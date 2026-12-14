import { findCampusRooms, findEquipmentRooms } from './campus-finder'
import { defaultPreferences, matchesRoomPreferences, roomUsage } from './room-usage'
import type { RoomRating } from './model'
import { finderExclusions } from './thermal-simulation'
import { roomEquipment } from './equipment'

const rating = (id: string, score: number): RoomRating => ({
  room: { id, score, heating: false, cooling: false }, fill: '#fff', optimal: false,
})

it('takes eligibility from the CSV, not from the floor or the fact that a temperature exists', () => {
  expect(roomUsage('D374').access).toBe('allowed')
  expect(roomUsage('D376').access).toBe('allowed')
  expect(roomUsage('D253').access).toBe('excluded')
  expect(roomUsage('D267').access).toBe('excluded')
  for (const id of ['A01', 'A09', 'A102', 'A106', 'A107', 'A108', 'A206', 'A304']) expect(roomUsage(id).access).toBe('allowed')
  for (let number = 305; number <= 317; number++) expect(roomUsage(`A${number}`).access).toBe('excluded')
  expect(roomUsage('unlisted').access).toBe('unknown')
})

it('recommends corrected air-conditioned rooms without requiring a thermal calculation', () => {
  const ids = ['D055', 'D057', 'D059', 'D061', 'D063', 'D065', 'D067', 'D069', 'D071']
  const results = findEquipmentRooms('cool', finderExclusions, roomEquipment, id => matchesRoomPreferences(id, defaultPreferences)).map(x => x.id)
  for (const id of ids) {
    expect(roomUsage(id).access).toBe('allowed')
    expect(results).toContain(id)
  }
  expect(roomUsage('D039').access).toBe('excluded')
  for (const id of ['D041', 'D297']) {
    expect(roomUsage(id).access).toBe('excluded')
    expect(results).not.toContain(id)
  }
  expect(roomEquipment.D041?.cooling).toBe(true)
})

it('only suggests rooms with matching uses and does not infer PCs from a generic study space', () => {
  const solo = { ...defaultPreferences, workMode: 'solo' } as const
  const group = { ...defaultPreferences, workMode: 'group' } as const
  expect(matchesRoomPreferences('D101', solo)).toBe(true)
  expect(matchesRoomPreferences('D101', group)).toBe(false)
  expect(matchesRoomPreferences('C17', group)).toBe(true)
  expect(matchesRoomPreferences('C17', solo)).toBe(false)
  expect(matchesRoomPreferences('D151', group)).toBe(true)
  expect(matchesRoomPreferences('D151', { ...group, needsWorkstation: true })).toBe(false)
  expect(matchesRoomPreferences('D297', { ...group, needsWorkstation: true })).toBe(false)
})

it('filters before ranking, including when equipment priority is enabled', () => {
  const eligible = (id: string) => matchesRoomPreferences(id, { workMode: 'group', needsWorkstation: true })
  const candidates = [rating('A302', 14), rating('D253', 15), rating('D151', 16), rating('D374', 21), rating('D376', 23)]
  expect(findCampusRooms(candidates, 'cool', {}, new Set(), eligible).map(x => x.room.id)).toEqual(['A302'])
  const equipment = Object.fromEntries(candidates.map(x => [x.room.id, { cooling: true }]))
  expect(findEquipmentRooms('cool', {}, equipment, eligible).map(x => x.id)).toEqual(['A302', 'D374', 'D376'])
})
