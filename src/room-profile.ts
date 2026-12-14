import { createClient, type User } from '@supabase/supabase-js'
import { useEffect, useRef, useState } from 'react'
import { defaultPreferences, type RoomPreferences } from './room-usage'
import type { Direction } from './model'

const googleIntent = 'ensea-profile-google-intent'
const callbackParams = new URLSearchParams(window.location.search)
export const googleReturn = (() => {
  if (!['code', 'error', 'error_code'].some(key => callbackParams.has(key)) && !window.location.hash.includes('error=')) return undefined
  try {
    const value = sessionStorage.getItem(googleIntent)
    if (!value) return undefined
    sessionStorage.removeItem(googleIntent)
    return { direction: value === 'cool' || value === 'warm' ? value : undefined } as { direction?: Direction }
  } catch { return undefined }
})()

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
function createProfileClient() {
  if (!url || !key?.startsWith('sb_publishable_')) return
  try {
    if (new URL(url).protocol === 'https:') return createClient(url, key, { auth: { flowType: 'pkce', detectSessionInUrl: true } })
  } catch { /* Invalid configuration must not block the map. */ }
}
const supabase = createProfileClient()

function googleAvatar(user: User) {
  const identity = user.identities?.find(item => item.provider === 'google')
  if (!identity && user.app_metadata.provider !== 'google') return
  const info = identity?.identity_data
  for (const value of [info?.avatar_url, info?.picture, user.user_metadata.avatar_url, user.user_metadata.picture]) {
    if (typeof value !== 'string') continue
    try {
      const url = new URL(value)
      if (url.protocol === 'https:' && url.hostname.endsWith('.googleusercontent.com') && !url.username && !url.password) return url.href
    } catch { /* An invalid image falls back to the account icon. */ }
  }
}

export function useRoomProfile() {
  const [preferences, setPreferences] = useState(defaultPreferences)
  const [account, setAccount] = useState<{ id: string; email?: string; avatar?: string }>()
  const [ready, setReady] = useState(!supabase)
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [hasSavedProfile, setHasSavedProfile] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const activeId = useRef<string>(undefined)
  const edited = useRef(false)

  function updatePreferences(next: RoomPreferences) {
    edited.current = true
    setPreferences(next)
  }

  useEffect(() => {
    if (!supabase) return
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      const user = session?.user
      setReady(true)
      if (user?.id === activeId.current) return
      if (activeId.current) {
        edited.current = false
        setPreferences(defaultPreferences)
      }
      activeId.current = user?.id
      setAccount(user ? { id: user.id, email: user.email, avatar: googleAvatar(user) } : undefined)
      setHasSavedProfile(false)
      setLoadingProfile(!!user)
      setNotice('')
    })
    return () => subscription.unsubscribe()
  }, [])

  const accountId = account?.id
  useEffect(() => {
    if (!supabase || !accountId) return
    const client = supabase
    let ignore = false
    async function load() {
      try {
        const { data, error } = await client.from('room_profiles').select('work_mode, needs_workstation').eq('user_id', accountId).maybeSingle()
        if (error) throw error
        if (!ignore && activeId.current === accountId) {
          setHasSavedProfile(!!data)
          if (data && !edited.current) {
            const mode = data.work_mode
            setPreferences({ workMode: mode === 'solo' || mode === 'group' ? mode : 'any', needsWorkstation: data.needs_workstation === true })
          }
        }
      } catch {
        if (!ignore && activeId.current === accountId) setNotice('Impossible de charger le profil. Le Localisateur reste utilisable.')
      } finally {
        if (!ignore && activeId.current === accountId) setLoadingProfile(false)
      }
    }
    void load()
    return () => { ignore = true }
  }, [accountId])

  async function signInWithGoogle(direction?: Direction) {
    if (!supabase) return
    setBusy(true)
    setNotice('')
    try {
      sessionStorage.setItem(googleIntent, direction ?? 'account')
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}${window.location.pathname}`, skipBrowserRedirect: true },
      })
      if (error || !data.url) throw error ?? new Error('Missing redirect')
      window.location.assign(data.url)
    } catch {
      try { sessionStorage.removeItem(googleIntent) } catch { /* Storage is optional outside OAuth. */ }
      setNotice('Impossible d’ouvrir la connexion Google. Vous pouvez utiliser le code e-mail ou continuer sans compte.')
      setBusy(false)
    }
  }

  async function sendCode(email: string) {
    if (!supabase) return false
    setBusy(true)
    setNotice('')
    try {
      const { error } = await supabase.auth.signInWithOtp({ email })
      if (error) throw error
      setNotice('Si l’envoi a réussi, le code est dans votre messagerie.')
      return true
    } catch {
      setNotice('Envoi impossible. Vérifiez l’adresse, puis réessayez dans quelques instants.')
      return false
    } finally { setBusy(false) }
  }

  async function verifyCode(email: string, token: string) {
    if (!supabase) return
    setBusy(true)
    setNotice('')
    try {
      const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' })
      if (error) throw error
    } catch {
      setNotice('Ce code n’a pas pu être vérifié. Réessayez ou demandez un nouveau code.')
    } finally { setBusy(false) }
  }

  async function save(next = preferences) {
    if (!supabase || !accountId || loadingProfile) return
    setBusy(true)
    setNotice('')
    try {
      const { error } = await supabase.from('room_profiles').upsert({
        user_id: accountId, work_mode: next.workMode, needs_workstation: next.needsWorkstation,
      })
      if (error) throw error
      if (activeId.current === accountId) {
        setHasSavedProfile(true)
        setNotice('Préférences sauvegardées.')
      }
    } catch {
      if (activeId.current === accountId) setNotice('Préférences non sauvegardées. Elles restent actives pour cette visite.')
    } finally { setBusy(false) }
  }

  async function remove() {
    if (!supabase || !accountId || loadingProfile) return
    setBusy(true)
    setNotice('')
    try {
      const { error } = await supabase.from('room_profiles').delete().eq('user_id', accountId)
      if (error) throw error
      if (activeId.current === accountId) {
        updatePreferences(defaultPreferences)
        setHasSavedProfile(false)
        setNotice('Profil de préférences supprimé. Votre connexion reste active.')
      }
    } catch {
      if (activeId.current === accountId) setNotice('Le profil n’a pas pu être supprimé. Réessayez.')
    } finally { setBusy(false) }
  }

  async function signOut() {
    if (!supabase) return
    setBusy(true)
    setNotice('')
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) throw error
    } catch {
      setNotice('Déconnexion impossible. Réessayez.')
    } finally { setBusy(false) }
  }

  return { preferences, updatePreferences, account, ready, busy, loadingProfile, hasSavedProfile, notice, configured: !!supabase, signInWithGoogle, sendCode, verifyCode, save, remove, signOut }
}
