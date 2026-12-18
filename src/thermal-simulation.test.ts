import { finderExclusions, hourMs, prepareWeather, projectedDirectBeam, simulateCampus, solveZone, thermalZoneDetails } from './thermal-simulation'
import type { Inputs } from './thermal-simulation'
import { freshSimulation } from './use-thermal-simulation'
import { getFloorDrawing } from './FloorPlan'
import { buildings } from './model'

const now = Date.parse('2025-06-30T15:25:00Z')
const hour = Math.floor(now / hourMs) * hourMs
const inputs: Inputs = { area: 50, volume: 145, gross: 30, glass: 18, opaque: 12, azimuths: [90, 180],
  weights: [.25, .75], layers: 2, roof: true, wallU: .47 }
function payload(temp = 20) {
  const times = Array.from({ length: 14 * 24 + 48 }, (_, i) => (hour + (i - 14 * 24) * hourMs) / 1000)
  const zeros = times.map(() => 0)
  return {
    hourly_units: { time: 'unixtime', temperature_2m: '°C', direct_normal_irradiance: 'W/m²', diffuse_radiation: 'W/m²', shortwave_radiation: 'W/m²' },
    hourly: { time: times, temperature_2m: times.map(() => temp), direct_normal_irradiance: [...zeros], diffuse_radiation: [...zeros], shortwave_radiation: [...zeros] },
  }
}

describe('live passive simulation', () => {
  it('uses the last completed hour and only keeps recent results during failures', () => {
    const result = simulateCampus(payload(), now)
    expect(result.hour).toBe(hour)
    expect(freshSimulation(result, hour + 2 * hourMs - 1)).toBe(result)
    expect(freshSimulation(result, hour + 2 * hourMs)).toBeUndefined()
    expect(freshSimulation(result, hour - 1)).toBeUndefined()
    expect(result.rooms.A01).toEqual(result.rooms.A02)
    for (const id of ['A01', 'A02', 'A03', 'A04']) expect(result.rooms[id]).toHaveProperty('temperature')
    expect(result.rooms.A09).toMatchObject({ issue: expect.any(String) })
    expect(result.rooms.A105).toMatchObject({ temperature: expect.closeTo(20, 7) })
    const mappedIds = buildings.flatMap(b => b.levels.flatMap(level =>
      getFloorDrawing({ buildingId: b.id, level })?.rooms.map(r => r.id) ?? []))
    expect(Object.keys(result.rooms).sort()).toEqual(mappedIds.sort())
  })

  it('calculates C17 and known facades without confusing access with simulation', () => {
    const { rooms } = simulateCampus(payload(), now)
    for (const id of ['C17', 'C07', 'D183']) expect(rooms[id]).toHaveProperty('temperature')
    expect(finderExclusions.C07).toMatch(/^Non exploitable/)
    for (const id of ['D041', 'D039', 'D037', 'D035', 'D033']) expect(rooms[id]).toHaveProperty('temperature')
    expect(finderExclusions.D041).toBe('Accès restreint confirmé')
    expect(finderExclusions.D297).toBe('Accès restreint confirmé')
    expect(finderExclusions.D039).toMatch(/^Non utilisable/)
    expect(rooms.D037).toHaveProperty('temperature')
    expect(rooms['D037-1']).toMatchObject({ issue: expect.stringContaining('Données manquantes') })
    expect(rooms.D379).toHaveProperty('issue')
  })

  it('preserves normal incidence and reduces the projected beam at oblique angles', () => {
    expect(projectedDirectBeam(800, 1)).toBe(800)
    expect(projectedDirectBeam(800, 0)).toBe(0)
    expect(projectedDirectBeam(800, -.5)).toBe(0)
    expect(projectedDirectBeam(800, .5) / 400 * .57).toBeCloseTo(.510, 3)
    const cosine75 = Math.cos(75 * Math.PI / 180)
    expect(projectedDirectBeam(800, cosine75) / (800 * cosine75) * .57).toBeCloseTo(.317, 3)
  })

  it('corrects only the direct beam and preserves diffuse and ground reflection', () => {
    const sample = payload()
    sample.hourly.diffuse_radiation.fill(100)
    sample.hourly.shortwave_radiation.fill(300)
    expect(Object.values(prepareWeather(sample, now).hours.at(-1)!.facade)).toEqual([80, 80, 80, 80])
    sample.hourly.direct_normal_irradiance.fill(800)
    const { facade, incident } = prepareWeather(sample, now).hours.at(-1)!
    expect(facade[62]).toBe(80)
    expect(incident[62]).toBe(80)
    expect(facade[242]).toBeGreaterThan(80)
    expect(incident[242]).toBeGreaterThan(facade[242])
  })

  it('projects weather onto the non-cardinal bearings from the campus footprint', () => {
    const { hours } = prepareWeather(payload(), now)
    expect(Object.keys(hours.at(-1)!.facade).map(Number)).toEqual([62, 152, 242, 332])
    expect(thermalZoneDetails('A108').inputs?.azimuths[0]).toBe(152)
    expect(thermalZoneDetails('A103').inputs?.azimuths).toEqual([62])
    expect(thermalZoneDetails('C104').inputs?.azimuths).toEqual([62])
    expect(thermalZoneDetails('C105').inputs?.azimuths).toEqual([332, 62])
    expect(thermalZoneDetails('D163').inputs?.azimuths).toEqual([332])
  })

  it('rejects gaps, wrong weather units and future-only weather', () => {
    const gap = payload()
    gap.hourly.time[20] += 3600
    expect(() => prepareWeather(gap, now)).toThrow('discontinu')
    const wrongUnit = payload()
    wrongUnit.hourly_units.temperature_2m = '°F'
    expect(() => prepareWeather(wrongUnit, now)).toThrow('Unités')
    expect(() => prepareWeather(payload(), hour - 20 * 24 * hourMs)).toThrow('insuffisant')
  })

  it('keeps the local summer maximum and does not expand blockers below 30 °C', () => {
    const { hours } = prepareWeather(payload(27), now)
    expect(hours.at(-1)?.summerDailyMax).toBe(27)
    const shifted = payload(31)
    const shift = Date.parse('2025-12-13T15:00:00Z') - hour
    shifted.hourly.time = shifted.hourly.time.map(t => t + shift / 1000)
    expect(prepareWeather(shifted, now + shift).hours.at(-1)?.summerDailyMax).toBeUndefined()
    const unknown = { ...inputs, azimuths: [62, 152], layers: null }
    expect(solveZone(unknown, hours)).toHaveProperty('temperature')
    expect(solveZone(unknown, prepareWeather(payload(30), now).hours)).toMatchObject({ issue: expect.stringContaining('Protection') })
  })

  it('activates known shutters at 200 W/m² of incident glazing irradiance in summer', () => {
    const run = (eastIncident: number, summerDailyMax: number | undefined, layers: number | null) =>
      solveZone({ ...inputs, layers }, Array.from({ length: 336 }, () => ({
        outdoor: 25, facade: { 90: 100, 180: 80 }, incident: { 90: eastIncident, 180: 100 }, summerDailyMax,
      })))
    // Incident flux is 500 * .25 + 100 * .75 = 200, even though effective flux is below 200.
    const open = run(500, undefined, 2)
    const deployed = run(500, 25, 2)
    expect(deployed).toHaveProperty('temperature')
    expect(deployed).not.toEqual(open)
    expect(run(499, 26.9, 2)).toEqual(open)
    expect(run(499, 27, 2)).toEqual(deployed)
    expect(run(500, 27, 0)).toEqual(open)
    expect(run(500, 27, null)).toEqual(open)
  })

  it('matches the offline hourly solver under the same projected irradiance and parameters', () => {
    const fixed = Array.from({ length: 336 }, (_, i) => {
      const facade = { 90: i % 24 * 8, 180: i % 24 * 16 }
      return { outdoor: 18 + i % 12, facade, incident: facade, summerDailyMax: i % 48 >= 24 ? 30 : undefined }
    })
    expect(solveZone(inputs, fixed)).toMatchObject({ temperature: expect.closeTo(37.38942466965835, 9) })
  })
})
