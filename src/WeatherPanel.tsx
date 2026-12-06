import { useEffect, useState } from 'react'
import { cacheKey, fetchWeather, refreshMs, sunPosition, usableWeather } from './weather'
import type { Weather } from './weather'

const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Paris' })
const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

function cachedWeather(): Weather | null {
  try {
    const sample: unknown = JSON.parse(localStorage.getItem(cacheKey) ?? 'null')
    return usableWeather(sample) ? sample : null
  } catch { return null }
}

export function WeatherPanel() {
  const [sample, setSample] = useState(cachedWeather)
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading')
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    let active = true
    let controller: AbortController | undefined
    async function refresh() {
      controller?.abort()
      const request = new AbortController()
      controller = request
      const timeout = window.setTimeout(() => request.abort(), 8_000)
      try {
        const next = await fetchWeather(request.signal)
        if (!active || controller !== request) return
        setSample(next)
        setStatus('ok')
        try { localStorage.setItem(cacheKey, JSON.stringify(next)) } catch { /* Storage is optional. */ }
      } catch {
        if (active && controller === request) setStatus('error')
      } finally {
        window.clearTimeout(timeout)
        if (active && controller === request) setNow(Date.now())
      }
    }
    const initial = window.setTimeout(refresh, 0)
    const polling = window.setInterval(refresh, refreshMs)
    const clock = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => {
      active = false
      controller?.abort()
      window.clearTimeout(initial)
      window.clearInterval(polling)
      window.clearInterval(clock)
    }
  }, [])

  const weather = usableWeather(sample, now) ? sample : null
  const age = weather ? Math.floor((now - weather.time) / 60_000) : 0
  const sun = sunPosition(new Date(now))
  return (
    <section className="panel weather-panel" aria-labelledby="weather-title">
      <h2 id="weather-title">Météo et soleil · Cergy</h2>
      <p className="support">Données météo modélisées, sans effet sur les couleurs fictives du plan.</p>
      <dl className="weather-grid">
        <div><dt>Température extérieure</dt><dd>{weather ? `${number.format(weather.temperature)} °C` : '—'}</dd></div>
        <div><dt>Rayonnement solaire horizontal</dt><dd>{weather ? `${number.format(weather.irradiance)} W/m²` : '—'}</dd></div>
        <div><dt>Soleil · position actuelle</dt><dd>{sun.aboveHorizon ? `Azimut ${number.format(sun.bearing)}° · hauteur ${number.format(sun.elevation)}°` : 'Sous l’horizon'}</dd></div>
      </dl>
      <p className="weather-status" role="status">
        {weather ? `${status === 'ok' && now - weather.time <= 2 * refreshMs ? 'Référence météo' : 'Dernière valeur connue'} : ${dateFormat.format(weather.time)} (heure de Paris) · il y a ${age} min.`
          : status === 'loading' ? 'Chargement de la météo…' : 'Données météo indisponibles.'}
      </p>
      <p className="weather-status">Sources : <a href="https://open-meteo.com/">Open-Meteo</a> · SunCalc (azimut mesuré depuis le nord).</p>
    </section>
  )
}
