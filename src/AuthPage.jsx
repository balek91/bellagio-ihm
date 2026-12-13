import { useState } from 'react'
import { supabase } from './supabase.js'
import { useSession } from './useSession.js'
import { site } from './data/index.js'

const homeUrl = () => `${window.location.origin}${window.location.pathname}`

export default function AuthPage() {
  const { session, loading } = useSession()
  const [mode, setMode] = useState('connexion')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  function changeMode(nextMode) {
    setMode(nextMode)
    setMessage('')
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    setError('')
    setPending(true)
    try {
      const { data, error: authError } = mode === 'inscription'
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: homeUrl() } })
        : await supabase.auth.signInWithPassword({ email, password })
      if (authError) throw authError
      if (data.session) {
        window.location.hash = '#accueil'
      } else {
        setMessage('Si votre inscription peut être finalisée, un e-mail de confirmation vous sera envoyé. Pensez à vérifier vos courriers indésirables.')
      }
    } catch (authError) {
      setError(`Connexion impossible : ${authError.message}`)
    } finally {
      setPending(false)
    }
  }

  async function signInWithProvider(provider) {
    setError('')
    setMessage('')
    setPending(true)
    try {
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: homeUrl() },
      })
      if (authError) throw authError
    } catch (authError) {
      setError(`Connexion impossible : ${authError.message}`)
      setPending(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-page-top">
        <a className="auth-back" href="#accueil">← Retour au site</a>
        <a className="auth-wordmark" href="#accueil">BELLAGIO</a>
      </div>
      <section className="auth-panel">
        <div className="eyebrow">LA FAMILLE BELLAGIO</div>
        <h1>{mode === 'connexion' ? 'RAVI DE VOUS' : 'BIENVENUE'}<br /><em>{mode === 'connexion' ? 'revoir !' : 'chez nous !'}</em></h1>
        <p className="auth-intro">{mode === 'connexion' ? 'Connectez-vous à votre compte.' : 'Créez votre compte en quelques instants.'}</p>
        {!supabase ? (
          <p className="auth-error" role="alert">La connexion est indisponible : configurez les variables Supabase du site.</p>
        ) : loading ? (
          <p role="status">Chargement de votre compte…</p>
        ) : session ? (
          <p>Vous êtes déjà connecté. <a className="auth-inline-link" href="#accueil">Retourner au site →</a></p>
        ) : (
          <>
            <div className="auth-social">
              <button type="button" disabled={pending} onClick={() => signInWithProvider('google')}><span aria-hidden="true">G</span> Continuer avec Google</button>
              <button type="button" disabled={pending} onClick={() => signInWithProvider('apple')}><span aria-hidden="true">●</span> Continuer avec Apple</button>
            </div>
            <div className="auth-divider"><span>OU AVEC VOTRE E-MAIL</span></div>
            <form className="auth-form" onSubmit={submit}>
              <label htmlFor="auth-email">Adresse e-mail</label>
              <input id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <label htmlFor="auth-password">Mot de passe</label>
              <input id="auth-password" type="password" autoComplete={mode === 'inscription' ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} required />
              <button className="auth-submit" type="submit" disabled={pending}>{pending ? 'Patientez…' : mode === 'connexion' ? 'Se connecter' : 'Créer mon compte'}</button>
            </form>
            {error && <p className="auth-error" role="alert">{error}</p>}
            {message && <p className="auth-message" role="status">{message}</p>}
            <p className="auth-switch">{mode === 'connexion' ? 'Pas encore de compte ?' : 'Déjà un compte ?'} <button type="button" disabled={pending} onClick={() => changeMode(mode === 'connexion' ? 'inscription' : 'connexion')}>{mode === 'connexion' ? 'Créer un compte' : 'Se connecter'}</button></p>
          </>
        )}
      </section>
      <nav className="legal-links" aria-label="Informations légales">
        {site.legal.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
    </main>
  )
}
