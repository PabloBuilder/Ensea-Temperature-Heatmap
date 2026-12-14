import { useEffect, useState } from 'react'
import { Clock, Compass, Info, Sun, Thermometer } from 'lucide-react'
import { cacheKey, fetchWeather, refreshMs, sunPosition, usableWeather } from './weather'
import type { Weather } from './weather'

const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })

function cachedWeather(): Weather | null {
  try {
    const sample: unknown = JSON.parse(localStorage.getItem(cacheKey) ?? 'null')
    return usableWeather(sample) ? sample : null
  } catch { return null }
}

export function WeatherPanel({
  simulationHour,
  simulationLoading,
  simulationError,
  expertMode = false,
}: {
  simulationHour?: number
  simulationLoading?: boolean
  simulationError?: string
  expertMode?: boolean
}) {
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
  const sun = sunPosition(new Date(now))
  const simLabel = simulationHour
    ? `Sim. ${timeFormat.format(simulationHour)}`
    : simulationLoading
      ? 'Calcul…'
      : simulationError
        ? 'Hors ligne'
        : '-'

  return (
    <section className="telemetry-bar" aria-label="Conditions extérieures et état de simulation · Cergy">
      <div className="telemetry-track">
        <div className="telemetry-item">
          <Thermometer size={14} aria-hidden="true" />
          <span className="telemetry-label">Ext. Cergy</span>
          <strong className="mono">{weather ? `${number.format(weather.temperature)} °C` : status === 'loading' ? '…' : '-'}</strong>
        </div>
        {expertMode && <>
        <div className="telemetry-item">
          <Sun size={14} aria-hidden="true" />
          <span className="telemetry-label">Rayonnement</span>
          <strong className="mono">{weather ? `${number.format(weather.irradiance)} W/m²` : '-'}</strong>
        </div>
        <div className="telemetry-item">
          <Compass size={14} aria-hidden="true" />
          <span className="telemetry-label">Soleil</span>
          <strong className="mono">{sun.aboveHorizon ? `${Math.round(sun.bearing)}° · h ${Math.round(sun.elevation)}°` : 'Sous l’horizon'}</strong>
        </div>
        </>}
        <div className={`telemetry-item telemetry-sim${simulationError ? ' is-warn' : ''}`}>
          <Clock size={14} aria-hidden="true" />
          <strong className="mono" role="status">{simLabel}</strong>
          <details className="simulation-info">
            <summary aria-label="Que signifie Sim. ?"><Info size={15} aria-hidden="true" /></summary>
            <p><strong>Sim. = Simulation.</strong> L’heure indique à quel moment correspondent les températures estimées sur la carte. Elles ne sont pas mesurées par des capteurs dans les salles.</p>
          </details>
        </div>
      </div>
    </section>
  )
}
