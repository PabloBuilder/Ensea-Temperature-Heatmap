/// <reference types="vitest/globals" />
import { getFloorDrawing, planRooms } from './FloorPlan'
import { buildings, demoFloor, demoRooms, rateRooms, recommend, sameFloor, thermalColor } from './model'

const roomIds = (results: ReturnType<typeof rateRooms>) => results.map(({ room }) => room.id)

describe('demonstration inventory', () => {
  it('exposes three buildings with levels 0 to 3 and keeps the plan at A1', () => {
    expect(buildings.map(({ id }) => id)).toEqual(['A', 'C', 'D'])
    const floors = buildings.flatMap(({ id, levels }) => {
      expect(levels).toEqual([0, 1, 2, 3])
      return levels.map((level) => ({ buildingId: id, level }))
    })
    expect(floors.filter((floor) => sameFloor(floor, demoFloor))).toEqual([{ buildingId: 'A', level: 1 }])
  })

  it('provides the four building A plans with all blue-labeled zones', () => {
    const ids = (level: number) => getFloorDrawing({ buildingId: 'A', level })?.rooms.map(({ id }) => id)
    expect(ids(0)).toEqual([...Array.from({ length: 9 }, (_, i) => `A0${i + 1}`), 'A09-regie', 'A015'])
    expect(ids(1)).toHaveLength(12)
    expect(ids(2)).toEqual(Array.from({ length: 12 }, (_, i) => `A${201 + i}`))
    expect(ids(3)).toEqual(Array.from({ length: 18 }, (_, i) => `A${301 + i}`))
    expect(getFloorDrawing({ buildingId: 'B', level: 0 })).toBeUndefined()
  })

  it('provides the four C plans and keeps service rooms out of the heatmap', () => {
    const ids = (level: number) => getFloorDrawing({ buildingId: 'C', level })?.rooms.map(({ id }) => id)
    expect(ids(0)).toEqual(['C01', ...Array.from({ length: 14 }, (_, i) => `C${String(i + 4).padStart(2, '0')}`), 'C19', 'C20'])
    for (const level of [1, 2, 3]) {
      const start = level === 1 ? 3 : 1
      expect(ids(level)).toEqual(Array.from({ length: 11 - start }, (_, i) => `C${level * 100 + start + i}`))
    }
    expect(getFloorDrawing({ buildingId: 'C', level: 0 })?.referenceSpaces?.map(({ label }) => label)).toEqual(expect.arrayContaining(['Réserve 02', 'Reprographie 03', 'Réserve 18']))
    expect(getFloorDrawing({ buildingId: 'C', level: 1 })?.referenceSpaces?.map(({ label }) => label)).toContain('Cantine')
  })

  it('provides all four D plans without duplicating 289 or including excluded service rooms', () => {
    const plans = [0, 1, 2, 3].map((level) => getFloorDrawing({ buildingId: 'D', level }))
    expect(plans.every((drawing) => drawing && drawing.rooms.length > 0)).toBe(true)
    expect(plans.every((drawing) => !!drawing?.exteriorLines)).toBe(true)
    const ids = plans.flatMap((drawing) => drawing?.rooms.map(({ id }) => id) ?? [])
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids).toContain('D289')
    expect(ids).not.toContain('D051')
    expect(ids).not.toContain('D053')
    expect(plans[0]?.rooms.find(({ id }) => id === 'DCurium')?.label).toBe('Curium')
    for (const label of ['014', '015', '016', '017', '018']) {
      expect(ids).not.toContain(`D${label}`)
      expect(plans[0]?.referenceSpaces?.some((space) => space.label === label)).toBe(false)
    }
    expect(plans[0]?.referenceSpaces?.map(({ label }) => label)).toEqual(expect.arrayContaining(['051', '053', 'WC']))
    expect(plans[2]?.referenceSpaces?.map(({ label }) => label)).toContain('Réserve')
    expect(plans[3]?.referenceSpaces?.map(({ label }) => label)).toContain('Serveurs')
    expect(plans[1]?.rooms.find(({ id }) => id === 'D151')?.label).toBe('Foyer')
    expect(plans[1]?.referenceSpaces?.map(({ label }) => label)).toContain('Fab Lab 167')
    expect(ids).not.toContain('D167')
    expect(ids).not.toContain('D351')
    expect(ids).not.toContain('D267-1')
    expect(ids).not.toContain('D283-2')
  })

  it('matches data to SVG rooms bijectively by identifier', () => {
    const dataIds = demoRooms.map(({ id }) => id)
    const shapeIds = planRooms.map(({ id }) => id)
    expect(new Set(dataIds).size).toBe(dataIds.length)
    expect([...shapeIds].sort()).toEqual([...dataIds].sort())
    expect([...shapeIds].sort()).toEqual(Array.from({ length: 12 }, (_, i) => `A${101 + i}`))
  })
})

describe('demo continuous color scale', () => {
  it('uses the fixed gradient with equipment disabled', () => {
    const ratings = rateRooms(demoRooms, false, 'cooling')
    expect(ratings.every(({ room, fill, optimal }) => fill === thermalColor(room.score) && !optimal)).toBe(true)
  })

  it('treats only rooms with relevant operating equipment as optimal', () => {
    const ratings = rateRooms(demoRooms, true, 'cooling')
    expect(roomIds(ratings.filter(({ optimal }) => optimal))).toEqual(['A102', 'A108'])
    expect(ratings.map(({ fill }) => fill)).toEqual(rateRooms(demoRooms, false, "cooling").map(({ fill }) => fill))
    expect(rateRooms(demoRooms, true, 'heating').every(({ optimal }) => optimal)).toBe(true)
  })
})

describe('demo recommendations', () => {
  it('groups the two closest cool scores without equipment', () => {
    const result = recommend(rateRooms(demoRooms, false, 'cooling'), 'cool', 'cooling')
    expect(roomIds(result.passive)).toEqual(['A101', 'A102'])
  })

  it('groups equipment priority separately from passive matches', () => {
    const result = recommend(rateRooms(demoRooms, true, 'cooling'), 'cool', 'cooling')
    expect(roomIds(result.optimal)).toEqual(['A102', 'A108'])
    expect(roomIds(result.passive)).toEqual(['A101'])
  })

  it('preserves ties and excludes optimally cooled rooms from warm results', () => {
    const result = recommend(rateRooms(demoRooms, true, 'cooling'), 'warm', 'cooling')
    expect(result.optimal).toEqual([])
    expect(roomIds(result.passive)).toEqual(['A105', 'A109'])
  })

  it('returns an empty result when all rooms are heated but cool is requested', () => {
    expect(recommend(rateRooms(demoRooms, true, 'heating'), 'cool', 'heating')).toEqual({ optimal: [], passive: [] })
  })
})
