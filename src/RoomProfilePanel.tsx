import { useEffect, useRef, useState } from 'react'
import type { useRoomProfile } from './room-profile'
import type { RoomPreferences, WorkMode } from './room-usage'

type Profile = ReturnType<typeof useRoomProfile>

type AuthView = 'login' | 'signup' | 'confirm' | 'forgot' | 'recovery-code'

function AccountPanel({ profile }: { profile: Profile }) {
  const [view, setView] = useState<AuthView>('login')
  const [email, setEmail] = useState('')
  const [confirmRemoval, setConfirmRemoval] = useState(false)
  const { account, busy, loadingProfile } = profile

  function switchTo(next: AuthView) {
    profile.clearNotice()
    setView(next)
  }

  const accountForm = view === 'login' || view === 'signup'
  const codeForm = view === 'confirm' || view === 'recovery-code'
  const isSignup = view === 'signup'

  return (
    <div className="profile-cloud">
      {!profile.configured ? (
        <p className="profile-note">La connexion n’est pas configurée. Vous pouvez continuer sans compte.</p>
      ) : !profile.ready ? (
        <p className="profile-note">Vérification de la connexion…</p>
      ) : profile.recovering && account ? (
        <form onSubmit={event => {
          event.preventDefault()
          const password = String(new FormData(event.currentTarget).get('password') ?? '')
          void profile.changePassword(password)
        }}>
          <label className="profile-field">Nouveau mot de passe
            <input name="password" type="password" required minLength={8} autoComplete="new-password" />
          </label>
          <p className="profile-note">Au moins 8 caractères.</p>
          <div className="profile-actions"><button className="profile-primary" type="submit" disabled={busy}>Enregistrer le mot de passe</button></div>
        </form>
      ) : account ? (
        <>
          {account.email && <p className="profile-note">Connecté : {account.email}</p>}
          {loadingProfile && <p className="profile-note">Chargement du profil…</p>}
          <div className="profile-actions">
            <button type="button" disabled={busy} onClick={() => { setConfirmRemoval(false); setEmail(''); switchTo('login'); void profile.signOut() }}>Se déconnecter</button>
            {!confirmRemoval && <button type="button" disabled={busy || loadingProfile} onClick={() => setConfirmRemoval(true)}>Supprimer le profil</button>}
          </div>
          {confirmRemoval && <div className="profile-actions">
            <span>Effacer les préférences enregistrées ?</span>
            <button type="button" disabled={busy || loadingProfile} onClick={() => { setConfirmRemoval(false); void profile.remove() }}>Confirmer</button>
            <button type="button" disabled={busy} onClick={() => setConfirmRemoval(false)}>Annuler</button>
          </div>}
        </>
      ) : (
        <>
          {accountForm && <div className="profile-actions auth-choices" role="group" aria-label="Accès au compte">
            <button type="button" aria-pressed={!isSignup} disabled={busy} onClick={() => switchTo('login')}>Connexion</button>
            <button type="button" aria-pressed={isSignup} disabled={busy} onClick={() => switchTo('signup')}>Créer un compte</button>
          </div>}
          <form key={view} onSubmit={async event => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const address = email.trim()
            if (codeForm) {
              await profile.verifyCode(address, String(data.get('code') ?? '').trim(), view === 'confirm' ? 'signup' : 'recovery')
            } else if (view === 'forgot') {
              if (await profile.requestPasswordReset(address)) switchTo('recovery-code')
            } else {
              const password = String(data.get('password') ?? '')
              const result = await (isSignup ? profile.signUp(address, password) : profile.signIn(address, password))
              if (result === 'confirm') switchTo('confirm')
            }
          }}>
            <fieldset className="auth-fields" disabled={busy}>
              {codeForm ? <label className="profile-field">{view === 'confirm' ? 'Code de confirmation' : 'Code de récupération'}
                <input name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]+" maxLength={10} />
              </label> : <label className="profile-field">Adresse e-mail
                <input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.currentTarget.value)} />
              </label>}
              {accountForm && <label className="profile-field">Mot de passe
                <input name="password" type="password" required minLength={isSignup ? 8 : undefined} autoComplete={isSignup ? 'new-password' : 'current-password'} />
              </label>}
            </fieldset>
            {isSignup && <p className="profile-note">Au moins 8 caractères. Votre adresse sera vérifiée par e-mail.</p>}
            {codeForm && <p className="profile-note">Saisissez le code reçu à l’adresse {email}. Si nécessaire, demandez un nouveau code.</p>}
            <div className="profile-actions">
              <button className="profile-primary" type="submit" disabled={busy}>{view === 'login' ? 'Se connecter' : view === 'signup' ? 'Créer mon compte' : view === 'forgot' ? 'Envoyer un code de récupération' : 'Vérifier le code'}</button>
              {view === 'login' && <button type="button" disabled={busy} onClick={() => switchTo('forgot')}>Mot de passe oublié ?</button>}
              {!accountForm && <button type="button" disabled={busy} onClick={() => switchTo('login')}>Revenir à la connexion</button>}
              {view === 'confirm' && <button type="button" disabled={busy} onClick={() => void profile.resendConfirmation(email.trim())}>Renvoyer le code</button>}
              {view === 'recovery-code' && <button type="button" disabled={busy} onClick={() => void profile.requestPasswordReset(email.trim())}>Renvoyer le code</button>}
            </div>
          </form>
        </>
      )}
      <p className="profile-note" role="status">{profile.notice}</p>
    </div>
  )
}

export type ProfileDialogMode = 'entry' | 'account' | 'questions'

export function RoomProfileDialog({ profile, mode, onClose, onQuestions, onGuest, onComplete, onResume }: {
  profile: Profile
  mode: ProfileDialogMode
  onClose: () => void
  onQuestions: () => void
  onGuest: () => void
  onComplete: (draft: RoomPreferences) => void
  onResume: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const node = dialog.current
    const trigger = document.activeElement
    node?.showModal()
    return () => {
      if (node?.open) node.close()
      requestAnimationFrame(() => {
        if (trigger instanceof HTMLElement && !document.querySelector('dialog[open]')) trigger.focus()
      })
    }
  }, [])
  useEffect(() => { title.current?.focus() }, [mode])

  const accountReady = !!profile.account && !profile.loadingProfile && !profile.recovering
  useEffect(() => {
    if (mode !== 'entry' || !accountReady) return
    if (profile.hasSavedProfile) onResume()
    else onQuestions()
  }, [mode, accountReady, profile.hasSavedProfile, onResume, onQuestions])

  return (
    <dialog ref={dialog} className="profile-dialog" aria-labelledby="profile-title"
      onCancel={event => { event.preventDefault(); onClose() }}>
      <button className="profile-close" type="button" aria-label="Fermer" onClick={onClose}>×</button>
      <h2 id="profile-title" ref={title} tabIndex={-1}>{mode === 'questions' ? 'Préciser mon besoin' : profile.recovering ? 'Réinitialiser le mot de passe' : profile.account ? 'Mon profil' : 'Connexion'}</h2>
      {mode === 'questions' ? <Questions initial={profile.preferences} connected={!!profile.account} onComplete={onComplete} /> : (
        <>
          <AccountPanel profile={profile} />
          <div className="profile-actions">
            {mode === 'entry' && !profile.account && <button type="button" onClick={onGuest}>Continuer sans compte</button>}
            {mode === 'account' && profile.account && !profile.recovering && <button type="button" onClick={onQuestions}>Modifier mes besoins</button>}
          </div>
        </>
      )}
    </dialog>
  )
}

function Questions({ initial, connected, onComplete }: {
  initial: RoomPreferences
  connected: boolean
  onComplete: (draft: RoomPreferences) => void
}) {
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState(initial)
  const stepTitle = useRef<HTMLLegendElement>(null)
  useEffect(() => { stepTitle.current?.focus() }, [step])
  const options: [WorkMode, string][] = [['solo', 'Travailler seul'], ['group', 'Travailler en groupe'], ['any', 'Indifférent']]
  return (
    <form onSubmit={event => { event.preventDefault(); if (step === 1) setStep(2); else onComplete(draft) }}>
      <p className="profile-note">Question {step} sur 2</p>
      <fieldset className="profile-options">
        <legend ref={stepTitle} tabIndex={-1}>{step === 1 ? 'Comment voulez-vous travailler ?' : 'Avez-vous besoin d’un poste informatique sur place ?'}</legend>
        {step === 1 ? options.map(([value, label]) => (
          <label key={value}><input type="radio" name="work-mode" checked={draft.workMode === value} onChange={() => setDraft({ ...draft, workMode: value })} />{label}</label>
        )) : [true, false].map(value => (
          <label key={String(value)}><input type="radio" name="workstation" checked={draft.needsWorkstation === value} onChange={() => setDraft({ ...draft, needsWorkstation: value })} />{value ? 'Oui, il me faut un poste' : 'Non, pas nécessaire'}</label>
        ))}
      </fieldset>
      {step === 2 && <p className="profile-note">{connected ? 'Vos réponses seront enregistrées dans votre profil.' : 'Vos réponses seront utilisées pour cette visite uniquement.'}</p>}
      <div className="profile-actions">
        {step === 2 && <button type="button" onClick={() => setStep(1)}>Retour</button>}
        <button className="profile-primary" type="submit">{step === 1 ? 'Suivant' : 'Voir les salles'}</button>
      </div>
    </form>
  )
}
