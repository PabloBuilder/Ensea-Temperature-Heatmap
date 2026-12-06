/// <reference types="vitest/globals" />
import { maxAgeMs, sunPosition, usableWeather } from './weather'

const now = Date.parse('2026-06-21T12:00:00Z')
const sample = { time: now - 900_000, temperature: 21, irradiance: 0, interval: 900 }

it('accepts zero irradiance but rejects missing, future and expired samples', () => {
  expect(usableWeather(sample, now)).toBe(true)
  expect(usableWeather({ ...sample, irradiance: null }, now)).toBe(false)
  expect(usableWeather({ ...sample, time: now + 1 }, now)).toBe(false)
  expect(usableWeather({ ...sample, time: now - maxAgeMs }, now)).toBe(false)
})

it('calculates a southward sun near noon in Cergy and detects night', () => {
  const sun = sunPosition(new Date(now))
  expect(sun.aboveHorizon).toBe(true)
  expect(sun.bearing).toBeGreaterThan(170)
  expect(sun.bearing).toBeLessThan(190)
  expect(sunPosition(new Date('2026-06-21T00:00:00Z')).aboveHorizon).toBe(false)
})
