import { useEffect, useRef, useState } from 'react'
import type { useRoomProfile } from './room-profile'
import type { RoomPreferences, WorkMode } from './room-usage'

type Profile = ReturnType<typeof useRoomProfile>

function AccountPanel({ profile }: { profile: Profile }) {
  const [email, setEmail] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [code, setCode] = useState('')
  const [confirmRemoval, setConfirmRemoval] = useState(false)
  const { account, busy, loadingProfile } = profile

  return (
      <div className="profile-cloud">
        {!profile.configured ? (
          <p className="profile-note">La sauvegarde en ligne n’est pas configurée. Vous pouvez utiliser vos préférences pour cette visite.</p>
        ) : !profile.ready ? (
          <p className="profile-note">Vérification de la connexion…</p>
        ) : account ? (
          <>
            {account.email && <p className="profile-note">Connecté : {account.email}</p>}
            {loadingProfile && <p className="profile-note">Chargement du profil…</p>}
            <div className="profile-actions">
              <button type="button" disabled={busy} onClick={() => { setConfirmRemoval(false); setEmail(''); setSentTo(''); setCode(''); void profile.signOut() }}>Se déconnecter</button>
              {!confirmRemoval && <button type="button" disabled={busy || loadingProfile} onClick={() => setConfirmRemoval(true)}>Supprimer le profil</button>}
            </div>
            {confirmRemoval && (
              <div className="profile-actions">
                <span>Effacer les préférences enregistrées ?</span>
                <button type="button" disabled={busy || loadingProfile} onClick={() => { setConfirmRemoval(false); void profile.remove() }}>Confirmer</button>
                <button type="button" disabled={busy} onClick={() => setConfirmRemoval(false)}>Annuler</button>
              </div>
            )}
          </>
        ) : sentTo ? (
          <form onSubmit={event => { event.preventDefault(); void profile.verifyCode(sentTo, code.trim()) }}>
            <label className="profile-field">
              Code envoyé à {sentTo}
              <input required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]+" maxLength={10} value={code} onChange={event => setCode(event.currentTarget.value)} />
            </label>
            <div className="profile-actions">
              <button type="submit" disabled={busy}>Me connecter</button>
              <button type="button" disabled={busy} onClick={() => { setCode(''); void profile.sendCode(sentTo) }}>Renvoyer le code</button>
              <button type="button" disabled={busy} onClick={() => { setSentTo(''); setCode('') }}>Changer d’adresse</button>
            </div>
          </form>
        ) : (
          <form onSubmit={async event => {
            event.preventDefault()
            const address = email.trim()
            if (await profile.sendCode(address)) setSentTo(address)
          }}>
            <p className="profile-note">Connectez-vous pour retrouver vos préférences sur un autre appareil. Aucun compte n’est nécessaire pour chercher une salle.</p>
            <label className="profile-field">
              Adresse e-mail
              <input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.currentTarget.value)} />
            </label>
            <div className="profile-actions"><button type="submit" disabled={busy}>Recevoir un code</button></div>
          </form>
        )}
        <p className="profile-note" role="status">{profile.notice}</p>
      </div>
  )
}

export type ProfileDialogMode = 'entry' | 'account' | 'questions'

export function RoomProfileDialog({ profile, mode, fromGoogle, onGoogle, onClose, onQuestions, onGuest, onComplete, onResume }: {
  profile: Profile
  mode: ProfileDialogMode
  fromGoogle: boolean
  onGoogle: () => void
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

  const accountReady = !!profile.account && !profile.loadingProfile
  useEffect(() => {
    if (mode !== 'entry' || !accountReady) return
    if (profile.hasSavedProfile) onResume()
    else onQuestions()
  }, [mode, accountReady, profile.hasSavedProfile, onResume, onQuestions])

  return (
    <dialog ref={dialog} className="profile-dialog" aria-labelledby="profile-title"
      onCancel={event => { event.preventDefault(); onClose() }}>
      <button className="profile-close" type="button" aria-label="Fermer" onClick={onClose}>×</button>
      <h2 id="profile-title" ref={title} tabIndex={-1}>{mode === 'questions' ? 'Préciser mon besoin' : profile.account ? 'Mon profil' : 'Connexion'}</h2>
      {mode === 'questions' ? <Questions initial={profile.preferences} connected={!!profile.account} onComplete={onComplete} /> : (
        <>
          {profile.configured && profile.ready && !profile.account && (
            <div className="profile-actions">
              <button type="button" disabled={profile.busy} onClick={onGoogle}>Continuer avec Google</button>
            </div>
          )}
          {fromGoogle && profile.ready && !profile.account && !profile.busy && !profile.notice && (
            <p className="profile-note" role="status">La connexion Google n’a pas abouti. Vous pouvez réessayer ou continuer sans compte.</p>
          )}
          <AccountPanel profile={profile} />
          <div className="profile-actions">
            {mode === 'entry' && !profile.account && <button type="button" onClick={onGuest}>Continuer sans compte</button>}
            {mode === 'account' && profile.account && <button type="button" onClick={onQuestions}>Modifier mes besoins</button>}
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
