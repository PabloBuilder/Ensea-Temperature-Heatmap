import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './room-profile'

type Snapshot = { counts: Record<string, number>; mine: string | null; accountId?: string }
const refreshMs = 5_000

export function useRoomPresence(enabled: boolean, accountId?: string) {
  const [snapshot, setSnapshot] = useState<Snapshot>()
  const [unavailable, setUnavailable] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const revision = useRef(0)

  const refresh = useCallback(async () => {
    if (!supabase) return
    const request = ++revision.current
    try {
      const { data, error } = await supabase.rpc('room_presence_snapshot').abortSignal(AbortSignal.timeout(refreshMs - 250))
      if (request !== revision.current) return
      if (error || !data?.counts) throw error ?? new Error('Missing counts')
      setSnapshot({ counts: data.counts, mine: data.mine, accountId })
      setUnavailable(false)
    } catch {
      if (request !== revision.current) return
      setSnapshot(undefined)
      setUnavailable(true)
    }
  }, [accountId])

  useEffect(() => {
    if (!supabase || !enabled) return
    function update() { if (!document.hidden) void refresh() }
    update()
    document.addEventListener('visibilitychange', update)
    const timer = window.setInterval(update, refreshMs)
    return () => {
      ++revision.current
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [enabled, refresh])

  async function declare(room: string | null) {
    if (!supabase || !accountId || busy) return
    setBusy(true)
    setNotice('')
    ++revision.current
    try {
      const { error } = await supabase.rpc('set_room_presence', { target_room: room }).abortSignal(AbortSignal.timeout(refreshMs))
      if (error) throw error
    } catch {
      setNotice('Impossible de confirmer la mise à jour de la présence. Vérifiez le compteur avant de réessayer.')
    } finally {
      await refresh()
      setBusy(false)
    }
  }

  return {
    counts: snapshot?.counts,
    mine: accountId && snapshot?.accountId === accountId ? snapshot.mine : null,
    unavailable: !supabase || unavailable,
    busy, notice, declare,
  }
}

export function presenceLabel(counts: Readonly<Record<string, number>> | undefined, id: string) {
  if (!counts) return undefined
  const count = counts[id] ?? 0
  return count ? `${count} présence${count > 1 ? 's déclarées' : ' déclarée'}` : 'Aucune présence signalée'
}
