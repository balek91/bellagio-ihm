import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthPage from './AuthPage.jsx'
import LegalPage from './LegalPage.jsx'
import { site } from './data/index.js'

const isLegalHash = (hash) => site.legal.links.some((link) => link.href === hash)

function Root() {
  const [hash, setHash] = useState(window.location.hash)
  const legalOrigin = useRef(null)
  const restoreScroll = useRef(false)

  useEffect(() => {
    let previousHash = window.location.hash
    const updateHash = () => {
      const nextHash = window.location.hash
      if (!isLegalHash(previousHash) && isLegalHash(nextHash)) {
        legalOrigin.current = {
          hash: previousHash,
          backHref: previousHash || '#accueil',
          scrollY: window.scrollY,
          source: previousHash === '#connexion' ? 'auth' : 'app',
        }
      } else if (isLegalHash(previousHash) && !isLegalHash(nextHash) && legalOrigin.current) {
        restoreScroll.current = nextHash === legalOrigin.current.hash || nextHash === legalOrigin.current.backHref
        if (!restoreScroll.current) legalOrigin.current = null
      }
      previousHash = nextHash
      setHash(nextHash)
    }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useLayoutEffect(() => {
    if (restoreScroll.current && legalOrigin.current && !isLegalHash(hash)) {
      window.scrollTo({ top: legalOrigin.current.scrollY, behavior: 'instant' })
      restoreScroll.current = false
      legalOrigin.current = null
    }
  }, [hash])

  const isLegal = isLegalHash(hash)
  const showAuth = hash === '#connexion'
  const keepApp = !showAuth && (!isLegal || legalOrigin.current?.source === 'app')
  const keepAuth = showAuth || (isLegal && legalOrigin.current?.source === 'auth')

  return (
    <>
      {keepApp && <div hidden={isLegal}><App /></div>}
      {keepAuth && <div hidden={isLegal}><AuthPage /></div>}
      {isLegal && <LegalPage hash={hash} backHref={legalOrigin.current?.backHref ?? '#accueil'} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
