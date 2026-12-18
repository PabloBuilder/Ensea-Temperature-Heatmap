import data from './data/thermal-zones.json'
import { campus, sunPosition } from './weather'
import { confirmedRestrictedRooms, confirmedUsableRooms } from './room-access-overrides'

export const hourMs = 3_600_000
const fields = ['temperature_2m', 'direct_normal_irradiance', 'diffuse_radiation', 'shortwave_radiation'] as const
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' })
const rad = Math.PI / 180
const shutterSolarThreshold = 200 // W/m² incident on the facade, weighted over the room glazing.
const shutterTemperatureThreshold = 27
// Preserve the existing coverage policy for rooms with undocumented shutters.
const unknownShutterBlockTemperature = 30

export type Inputs = {
  area: number; volume: number; gross: number; glass: number; opaque: number
  azimuths: number[]; weights: number[] | null; layers: number | null; roof: boolean; wallU: number
}
// facade is corrected for relative glazing transmission; incident is before the glazing.
export type Hour = { outdoor: number; facade: Record<number, number>; incident: Record<number, number>; summerDailyMax?: number }
export type Estimate = { temperature: number } | { issue: string }
export type Simulation = { hour: number; rooms: Record<string, Estimate> }
const zoneByRoom: Record<string, string> = data.zoneByRoom
const zones: Record<string, string | Inputs | undefined> = data.zones
const azimuths = [...new Set(Object.values(zones).flatMap(zone =>
  zone && typeof zone !== 'string' ? zone.azimuths : []))]
export function thermalBlocker(room: string) {
  const zone = zones[zoneByRoom[room]]
  return typeof zone === 'string' ? zone : zone ? undefined : 'Données thermiques non renseignées.'
}
export function thermalZoneDetails(room: string): { zoneId: string; inputs?: Inputs; blocker?: string } {
  const zoneId = zoneByRoom[room] ?? room
  const zone = zones[zoneId]
  if (typeof zone === 'string') return { zoneId, blocker: zone }
  if (zone) return { zoneId, inputs: zone }
  return { zoneId, blocker: 'Données thermiques non renseignées.' }
}
export const finderExclusions: Readonly<Record<string, string | undefined>> = {
  ...Object.fromEntries(Object.entries(data.finderExclusions).filter(([id]) => !confirmedUsableRooms.has(id))),
  ...Object.fromEntries(Array.from(confirmedRestrictedRooms, id => [id, 'Accès restreint confirmé'])),
}

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object') throw new Error('Réponse météo non valide')
  return value as Record<string, unknown>
}
const isFiniteNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)

export function projectedDirectBeam(dni: number, incidenceCosine: number): number {
  if (incidenceCosine <= 0) return 0
  const cosI = Math.min(1, incidenceCosine)
  // Fresnel approximation for two uncoated panes (four interfaces); normalized at normal incidence.
  const n = 1.52
  const cosT = Math.sqrt(1 - (1 - cosI ** 2) / n ** 2)
  const rs = ((cosI - n * cosT) / (cosI + n * cosT)) ** 2
  const rp = ((n * cosI - cosT) / (n * cosI + cosT)) ** 2
  const r0 = ((1 - n) / (1 + n)) ** 2
  const transmission = (r: number) => (1 - r) / (1 + 3 * r)
  const relative = (transmission(rs) + transmission(rp)) / (2 * transmission(r0))
  return dni * cosI * relative
}

export function prepareWeather(value: unknown, now = Date.now()): { hour: number; hours: Hour[] } {
  const payload = asRecord(value)
  const hourly = asRecord(payload.hourly)
  const units = asRecord(payload.hourly_units)
  const times = hourly.time
  if (units.time !== 'unixtime' || !Array.isArray(times) || !times.length || !times.every(isFiniteNumber)) throw new Error('Horaires météo invalides')
  const series = fields.map((field, i) => {
    const values = hourly[field]
    if (!Array.isArray(values) || values.length !== times.length || units[field] !== (i ? 'W/m²' : '°C')) throw new Error('Unités ou séries météo invalides')
    return values as unknown[]
  })
  const currentHour = Math.floor(now / hourMs) * hourMs
  const firstTime = times[0] * 1000
  const daily = new Map<string, { count: number; max: number }>()
  for (let i = 0; i < times.length; i++) {
    const time = times[i] * 1000
    if (time % hourMs || time !== firstTime + i * hourMs) throw new Error('Historique météo discontinu')
    const temperature = series[0][i]
    if (!isFiniteNumber(temperature)) continue
    const date = dateFormat.format(time)
    const old = daily.get(date)
    daily.set(date, { count: (old?.count ?? 0) + 1, max: Math.max(old?.max ?? -Infinity, temperature) })
  }
  const hours: Hour[] = []
  let lastHour = 0
  for (let i = 0; i < times.length; i++) {
    const time = times[i] * 1000
    if (time > currentHour) break
    const values = series.map(s => s[i])
    if (!values.every(isFiniteNumber) || values.slice(1).some(n => n < 0)) throw new Error('Échantillon météo incomplet ou invalide')
    const midpoint = time - hourMs / 2
    const date = dateFormat.format(midpoint)
    const month = Number(date.slice(5, 7))
    const hotSeason = month >= 6 && month <= 9
    const day = daily.get(date)
    if (hotSeason && day?.count !== 24) {
      if (time <= firstTime + 24 * hourMs) continue
      throw new Error('Maximum journalier incomplet pour le scénario des volets')
    }
    const [outdoor, directNormal, diffuse, global] = values
    const { elevation, bearing } = sunPosition(new Date(midpoint))
    const facade: Record<number, number> = {}
    const incident: Record<number, number> = {}
    const indirect = diffuse * .5 + global * .1
    for (const direction of azimuths) {
      const cosine = elevation > 0 ? Math.max(0, Math.cos(elevation * rad) * Math.cos((bearing - direction) * rad)) : 0
      incident[direction] = directNormal * cosine + indirect
      facade[direction] = projectedDirectBeam(directNormal, cosine) + indirect
    }
    hours.push({ outdoor, facade, incident, summerDailyMax: hotSeason ? day?.max : undefined })
    lastHour = time
  }
  if (lastHour !== currentHour || hours.length < 7 * 24) throw new Error('Historique récent insuffisant pour initialiser le modèle')
  return { hour: lastHour, hours }
}

export async function fetchHourlyWeather(signal: AbortSignal): Promise<unknown> {
  const query = new URLSearchParams({ latitude: String(campus.latitude), longitude: String(campus.longitude),
    hourly: fields.join(','), past_days: '14', forecast_days: '2', timezone: 'UTC', timeformat: 'unixtime' })
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`, { signal })
  if (!response.ok) throw new Error(`Open-Meteo : HTTP ${response.status}`)
  return response.json()
}

export function solveZone(input: Inputs, hours: Hour[]): Estimate {
  const { area, volume, glass, opaque, gross, roof, wallU, azimuths: orientations, weights, layers } = input
  const at = 4.5 * area, am = 2.5 * area
  const hms = 9.1 * am, his = 3.45 * at, hw = 2.90 * glass
  const hop = wallU * opaque + (roof ? .36 * area : 0)
  if (!hours.length || area <= 0 || volume <= 0 || glass < 0 || glass > gross || hop < 0 || hop >= hms) return { issue: 'Géométrie ou conductance hors domaine' }
  if (glass > 0 && !orientations.length) return { issue: 'Orientation solaire non résolue' }
  if (layers === null && hours.some(h => (h.summerDailyMax ?? -Infinity) >= unknownShutterBlockTemperature)) {
    return { issue: 'Protection solaire inconnue sur la période chaude' }
  }
  const hem = hop * hms / (hms - hop), hve = 1200 * .25 * volume / 3600
  const h1 = hve * his / (hve + his), h2 = h1 + hw, d = hms + h2
  const k = hem + hms * h2 / d, capacity = 165000 * area / 3600
  const initial = hours[0].outdoor
  let tm = initial, low = initial - 5, high = initial + 5, air = initial
  let spread = 10
  const next = (mass: number, f: number) => ((capacity - .5 * k) * mass + f) / (capacity + .5 * k)
  const weightedFlux = (radiation: Record<number, number>) => orientations.reduce(
    (sum, a, i) => sum + radiation[a] * (weights?.[i] ?? 1 / orientations.length), 0)
  for (const { outdoor, facade, incident, summerDailyMax } of hours) {
    const flux = weightedFlux(facade)
    const deployShutters = layers !== null && layers > 0 && summerDailyMax !== undefined
      && (summerDailyMax >= shutterTemperatureThreshold || weightedFlux(incident) >= shutterSolarThreshold)
    const gain = .57 * glass * flux * (deployShutters ? .70 ** layers : 1)
    const b = (1 - am / at - hw / (9.1 * at)) * gain + (hw + h1) * outdoor
    const f = gain * am / at + hem * outdoor + hms * b / d
    const nextTm = next(tm, f), nextLow = next(low, f), nextHigh = next(high, f)
    const airFrom = (mean: number) => (his * (hms * mean + b) / d + hve * outdoor) / (his + hve)
    air = airFrom((tm + nextTm) / 2)
    spread = Math.abs(airFrom((high + nextHigh) / 2) - airFrom((low + nextLow) / 2))
    tm = nextTm; low = nextLow; high = nextHigh
  }
  if (!Number.isFinite(air) || !Number.isFinite(spread)) return { issue: 'Simulation non valide' }
  return spread > .2 ? { issue: 'Historique trop court pour stabiliser la simulation' } : { temperature: air }
}

export function simulateCampus(payload: unknown, now = Date.now()): Simulation {
  const { hour, hours } = prepareWeather(payload, now)
  const estimates = Object.fromEntries(Object.entries(zones).map(([id, input]) =>
    [id, typeof input === 'string' ? { issue: input } : input ? solveZone(input, hours) : { issue: 'Données thermiques non renseignées.' }]))
  return { hour, rooms: Object.fromEntries(Object.entries(zoneByRoom).map(([room, zone]) => [room, estimates[zone]])) }
}