import { getPosition } from 'suncalc'

// Campus reference point, Cergy; independent of any floor plan.
export const campus = { latitude: 49.03937, longitude: 2.07279 }
export const refreshMs = 15 * 60_000
export const maxAgeMs = 2 * 60 * 60_000
export const cacheKey = 'ensea:weather:v1'
export type Weather = { time: number; temperature: number; irradiance: number; interval: number }

export function usableWeather(value: unknown, now = Date.now()): value is Weather {
  if (!value || typeof value !== 'object') return false
  const { temperature, irradiance, time, interval } = value as Weather
  return Number.isFinite(temperature) && Number.isFinite(irradiance) && irradiance >= 0 &&
    Number.isFinite(interval) && interval > 0 && Number.isFinite(time) && time <= now && now - time < maxAgeMs
}

export async function fetchWeather(signal: AbortSignal): Promise<Weather> {
  const query = new URLSearchParams({
    latitude: String(campus.latitude), longitude: String(campus.longitude),
    current: 'temperature_2m,shortwave_radiation', temperature_unit: 'celsius', timeformat: 'unixtime',
  })
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`, { signal })
  if (!response.ok) throw new Error(`Open-Meteo HTTP ${response.status}`)
  const { current, current_units: units } = await response.json()
  if (!current || units?.temperature_2m !== '°C' || units?.shortwave_radiation !== 'W/m²' || typeof current.time !== 'number') {
    throw new Error('Invalid Open-Meteo payload')
  }
  const sample = { time: current.time * 1000, temperature: current.temperature_2m, irradiance: current.shortwave_radiation, interval: current.interval }
  if (!usableWeather(sample)) throw new Error('Invalid or expired Open-Meteo sample')
  return sample
}

export function sunPosition(date: Date) {
  const { altitude, azimuth } = getPosition(date, campus.latitude, campus.longitude)
  const elevation = altitude * 180 / Math.PI
  return { elevation, bearing: (azimuth * 180 / Math.PI + 540) % 360, aboveHorizon: elevation > 0 }
}
