import { useEffect, useState } from 'react'
import { hourMs, fetchHourlyWeather, simulateCampus } from './thermal-simulation'
import type { Simulation } from './thermal-simulation'
import { refreshMs } from './weather'

export const simulationExpiryMs = 2 * hourMs
export function freshSimulation(snapshot: Simulation | undefined, now: number) {
  return snapshot !== undefined && snapshot.hour <= now && now - snapshot.hour < simulationExpiryMs ? snapshot : undefined
}

export function useThermalSimulation() {
  const [state, setState] = useState<{ snapshot?: Simulation; error?: string; loading: boolean }>({ loading: true })
  useEffect(() => {
    let mounted = true
    let controller: AbortController | undefined
    let timeout: ReturnType<typeof setTimeout> | undefined
    function expire() {
      setState(old => old.snapshot && !freshSimulation(old.snapshot, Date.now()) ? { ...old, snapshot: undefined } : old)
    }
    async function refresh() {
      if (controller) return
      const request = new AbortController()
      controller = request
      timeout = setTimeout(() => request.abort(), 12_000)
      try {
        const payload = await fetchHourlyWeather(request.signal)
        if (!mounted) return
        const snapshot = simulateCampus(payload)
        setState({ snapshot, loading: false })
      } catch {
        if (mounted) setState(old => ({ snapshot: freshSimulation(old.snapshot, Date.now()),
          loading: false, error: 'Historique météo indisponible ou incomplet.' }))
      } finally {
        clearTimeout(timeout)
        controller = undefined
      }
    }
    function visible() {
      if (document.visibilityState === 'visible') {
        expire()
        void refresh()
      }
    }
    void refresh()
    document.addEventListener('visibilitychange', visible)
    const refreshTimer = setInterval(() => void refresh(), refreshMs)
    const expiryTimer = setInterval(expire, 30_000)
    return () => {
      mounted = false
      controller?.abort()
      clearTimeout(timeout)
      clearInterval(refreshTimer)
      clearInterval(expiryTimer)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [])
  return state
}
