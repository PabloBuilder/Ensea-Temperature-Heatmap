import { useState } from 'react'
import type { useRoomProfile } from './room-profile'

type Profile = ReturnType<typeof useRoomProfile>

export function RoomProfilePanel({ profile }: { profile: Profile }) {
  const [email, setEmail] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [code, setCode] = useState('')
  const [confirmRemoval, setConfirmRemoval] = useState(false)
  const { preferences, updatePreferences, account, busy, loadingProfile } = profile

  return (
    <details className="usage-profile">
      <summary>Préciser mon besoin · facultatif</summary>
      <label className="profile-field">
        Je cherche à
        <select value={preferences.workMode} onChange={event => {
          const mode = event.currentTarget.value
          updatePreferences({ ...preferences, workMode: mode === 'solo' || mode === 'group' ? mode : 'any' })
        }}>
          <option value="any">Indifférent</option>
          <option value="solo">Travailler seul</option>
          <option value="group">Travailler en groupe</option>
        </select>
      </label>
      <label className="profile-check">
        <input type="checkbox" checked={preferences.needsWorkstation}
          onChange={event => updatePreferences({ ...preferences, needsWorkstation: event.currentTarget.checked })} />
        J’ai besoin d’un poste informatique sur place
      </label>
      <p className="profile-note">Les usages sont déduits des types de salles. Le nombre de places et l’occupation ne sont pas vérifiés.</p>

      <div className="profile-cloud">
        <strong>Mon profil</strong>
        {!profile.configured ? (
          <p className="profile-note">La sauvegarde en ligne n’est pas configurée. Vous pouvez utiliser vos préférences pour cette visite.</p>
        ) : !profile.ready ? (
          <p className="profile-note">Vérification de la connexion…</p>
        ) : account ? (
          <>
            {account.email && <p className="profile-note">Connecté : {account.email}</p>}
            {loadingProfile && <p className="profile-note">Chargement du profil…</p>}
            <div className="profile-actions">
              <button type="button" disabled={busy || loadingProfile} onClick={() => void profile.save()}>Sauvegarder mes préférences</button>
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
    </details>
  )
}
