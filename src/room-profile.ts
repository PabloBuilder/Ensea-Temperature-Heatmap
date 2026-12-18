import { createClient } from '@supabase/supabase-js'
import { useEffect, useRef, useState } from 'react'
import { defaultPreferences, type RoomPreferences } from './room-usage'
const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
function createProfileClient() {
  if (!url || !key?.startsWith('sb_publishable_')) return
  try {
    if (new URL(url).protocol === 'https:') return createClient(url, key, { auth: { detectSessionInUrl: false } })
  } catch { /* Invalid configuration must not block the map. */ }
}
export const supabase = createProfileClient()

export function useRoomProfile() {
  const [preferences, setPreferences] = useState(defaultPreferences)
  const [account, setAccount] = useState<{ id: string; email?: string }>()
  const [ready, setReady] = useState(!supabase)
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [hasSavedProfile, setHasSavedProfile] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [recovering, setRecovering] = useState(false)
  const activeId = useRef<string>(undefined)
  const edited = useRef(false)

  function updatePreferences(next: RoomPreferences) {
    edited.current = true
    setPreferences(next)
  }

  useEffect(() => {
    if (!supabase) return
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') setRecovering(false)
      const user = session?.user
      setReady(true)
      if (user?.id === activeId.current) return
      if (activeId.current) {
        edited.current = false
        setPreferences(defaultPreferences)
      }
      activeId.current = user?.id
      setAccount(user ? { id: user.id, email: user.email } : undefined)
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

  async function runAuth<T>(action: () => Promise<T>, failure: string) {
    setBusy(true)
    setNotice('')
    try { return await action() }
    catch (error) {
      const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : undefined
      setNotice(code === 'weak_password' ? 'Le service de connexion refuse ce mot de passe. Sa politique de sécurité doit être modifiée.' : failure)
    }
    finally { setBusy(false) }
  }

  function signIn(email: string, password: string) {
    if (!supabase) return
    const client = supabase
    return runAuth(async () => {
      const { error } = await client.auth.signInWithPassword({ email, password })
      if (error?.code === 'email_not_confirmed') return 'confirm' as const
      if (error) throw error
    }, 'Connexion impossible. Vérifiez vos identifiants ou réinitialisez votre mot de passe.')
  }

  function signUp(email: string, password: string) {
    if (!supabase) return
    const client = supabase
    return runAuth(async () => {
      const { data, error } = await client.auth.signUp({ email, password })
      if (error) throw error
      return data.session ? 'connected' as const : 'confirm' as const
    }, 'Création du compte impossible. Vérifiez votre adresse e-mail et réessayez plus tard.')
  }

  function resendConfirmation(email: string) {
    if (!supabase) return
    const client = supabase
    return runAuth(async () => {
      const { error } = await client.auth.resend({ type: 'signup', email })
      if (error) throw error
      setNotice('Si cette adresse attend une confirmation, un code a été envoyé.')
    }, 'Impossible de renvoyer le code pour le moment.')
  }

  function requestPasswordReset(email: string) {
    if (!supabase) return
    const client = supabase
    return runAuth(async () => {
      const { error } = await client.auth.resetPasswordForEmail(email)
      if (error) throw error
      return true
    }, 'Impossible de demander un code pour le moment. Réessayez plus tard.')
  }

  function verifyCode(email: string, token: string, type: 'signup' | 'recovery') {
    if (!supabase) return
    const client = supabase
    return runAuth(async () => {
      if (type === 'recovery') setRecovering(true)
      try {
        const { error } = await client.auth.verifyOtp({ email, token, type })
        if (error) throw error
      } catch (error) {
        if (type === 'recovery') setRecovering(false)
        throw error
      }
    }, 'Code invalide ou expiré. Vérifiez-le ou demandez un nouveau code.')
  }

  function changePassword(password: string) {
    if (!supabase || !recovering) return
    const client = supabase
    return runAuth(async () => {
      const { error } = await client.auth.updateUser({ password })
      if (error) throw error
      setRecovering(false)
      setNotice('Mot de passe mis à jour.')
    }, 'Impossible de changer le mot de passe. Choisissez un nouveau mot de passe et réessayez.')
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

  return { preferences, updatePreferences, account, ready, busy, loadingProfile, hasSavedProfile, notice, configured: !!supabase, recovering, signIn, signUp, requestPasswordReset, resendConfirmation, verifyCode, changePassword, clearNotice: () => setNotice(''), save, remove, signOut }
}
