import { useState } from 'react'
import { site } from './data'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/anton'
import './App.css'

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { brand, navigation, hero, highlights, menu, story, visit, footer } = site

  return (
    <>
      <header className="header">
        <a className="brand" href="#accueil" aria-label={brand.homeLabel}>
          <span className="brand-mark" aria-hidden="true">B<span>✳</span></span>
          <span className="brand-name">{brand.name}<small>{brand.subtitle}</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? navigation.close : navigation.open} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'navigation is-open' : 'navigation'} id="navigation" aria-label={navigation.label}>
          {navigation.links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          <a className="nav-cta" href={brand.phoneLink}>{navigation.call} <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-copy">
            <div className="eyebrow light"><span className="sparkle">✳</span> {hero.eyebrow}</div>
            <h1>{hero.title}<br /><em>{hero.accent}</em></h1>
            <p>{hero.description}</p>
            <div className="hero-actions">
              <a className="button button-yellow" href="#carte">{hero.primary} <Arrow /></a>
              <a className="text-link light-link" href="#emplacements">{hero.secondary} <Arrow diagonal /></a>
            </div>
            <div className="hero-bottom"><span>{hero.bottomLeft}</span><span>{hero.bottomRight}</span></div>
          </div>
          <div className="hero-image" role="img" aria-label={hero.imageAlt} style={{ backgroundImage: `url("${hero.image}"), url("/pizza-fallback.svg")` }}>
            <div className="hero-image-shade"></div>
            <div className="round-stamp"><span>{hero.stampTop}</span><strong>✳</strong><span>{hero.stampBottom}</span></div>
            <span className="image-caption">{hero.imageCaption}</span>
          </div>
        </section>

        <div className="ribbon" aria-label={highlights.join(' · ')}>
          <div className="ribbon-inner" aria-hidden="true">{[...highlights, ...highlights].map((item, index) => <span key={index}>{item} <b>✳</b></span>)}</div>
        </div>

        <section className="menu-section section" id="carte">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="sparkle">✳</span> {menu.eyebrow}</div>
              <h2>{menu.title}<br /><span>{menu.accent}</span></h2>
            </div>
            <div className="section-intro"><p>{menu.description}</p><a className="underlined-link" href="#toute-la-carte">{menu.link} <Arrow /></a></div>
          </div>
          <div className="pizza-grid">
            {menu.featured.map((pizza, index) => (
              <article className="pizza-card" key={pizza.name}>
                <div className="pizza-photo-wrap">
                  <img className="pizza-photo" src={pizza.image} alt={pizza.imageAlt} loading="lazy" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
                  <span className="pizza-number">0{index + 1} / {menu.featured.length.toString().padStart(2, '0')}</span>
                  {pizza.tag && <span className="pizza-tag">{pizza.tag}</span>}
                </div>
                <div className="pizza-title"><h3>{pizza.name}</h3><span>{pizza.price} €</span></div>
                <p>{pizza.description}</p>
              </article>
            ))}
          </div>
          <div className="full-menu" id="toute-la-carte">
            <div><span className="small-label">{menu.moreLabel}</span><h3>{menu.moreTitle}</h3></div>
            <div className="menu-list">{menu.more.map((pizza) => <div className="menu-list-item" key={pizza.name}><div><strong>{pizza.name}</strong><p>{pizza.description}</p></div><span>{pizza.price} €</span></div>)}</div>
          </div>
          <p className="menu-note">{menu.note}</p>
        </section>

        <section className="story" id="histoire">
          <div className="story-image" role="img" aria-label={story.imageAlt} style={{ backgroundImage: `url("${story.image}"), url("/pizza-fallback.svg")` }}><span>{story.imageCaption}</span></div>
          <div className="story-copy">
            <div className="eyebrow light"><span className="sparkle">✳</span> {story.eyebrow}</div>
            <h2>{story.title}<br /><em>{story.accent}</em></h2>
            <p>{story.description}</p>
            <a className="text-link light-link" href="#emplacements">{story.link} <Arrow diagonal /></a>
            <span className="story-star" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="visit section" id="emplacements">
          <div className="visit-heading"><div className="eyebrow"><span className="sparkle">✳</span> {visit.eyebrow}</div><h2>{visit.title}<br /><span>{visit.accent}</span></h2><p>{visit.description}</p></div>
          <div className="visit-card">
            <div className="visit-card-top"><span>{visit.cardLabel}</span><span className="visit-icon">↗</span></div>
            <h3>{visit.city}</h3>
            <p>{visit.address}<br />{visit.postcode}</p>
            <div className="visit-hours"><span>{visit.days}</span><strong>{visit.hours}</strong></div>
            <p className="hours-note">{visit.note}</p>
            <a className="button button-green" href={visit.mapLink} target="_blank" rel="noreferrer">{visit.directions} <Arrow diagonal /></a>
          </div>
          <div className="visit-decoration" aria-hidden="true">B<span>✳</span></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div><div className="footer-brand">{brand.name}<span>✳</span></div><p>{footer.tagline}</p></div>
          <div className="footer-contact"><span>{footer.callLabel}</span><a href={brand.phoneLink}>{brand.phone}</a></div>
          <a className="footer-top" href="#accueil">{footer.backToTop} ↑</a>
        </div>
        <div className="footer-bottom"><span>{footer.copyright}</span><span>{footer.signoff}</span></div>
      </footer>
    </>
  )
}

export default App
