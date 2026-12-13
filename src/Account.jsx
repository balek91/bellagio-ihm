import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabase.js'
import { useSession } from './useSession.js'

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

export default function Account() {
  const { session, loading } = useSession()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const accountRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dismiss = (event) => {
      if (event.type === 'keydown' && event.key === 'Escape') setOpen(false)
      if (event.type === 'pointerdown' && !accountRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  async function signOut() {
    setError('')
    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) throw signOutError
      setOpen(false)
    } catch (signOutError) {
      setError(`Déconnexion impossible : ${signOutError.message}`)
    }
  }

  return (
    <div className="account" ref={accountRef}>
      {loading ? (
        <span className="account-icon account-loading" aria-label="Chargement du compte"><UserIcon /></span>
      ) : session ? (
        <>
          <button className="account-icon" type="button" aria-label="Mon compte" aria-expanded={open} aria-controls="account-card" onClick={() => setOpen(!open)}>
            <UserIcon />
          </button>
          {open && (
            <div className="account-card" id="account-card">
              <span className="account-card-label">MON COMPTE</span>
              <strong>{session.user.user_metadata?.full_name || 'Bonjour !'}</strong>
              <p>{session.user.email || 'Compte connecté'}</p>
              <button type="button" onClick={signOut}>Se déconnecter</button>
              {error && <p className="auth-error" role="alert">{error}</p>}
            </div>
          )}
        </>
      ) : (
        <a className="account-icon" href="#connexion" aria-label="Se connecter ou créer un compte"><UserIcon /></a>
      )}
    </div>
  )
}
