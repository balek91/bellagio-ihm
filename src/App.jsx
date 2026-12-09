import { useEffect, useRef, useState } from 'react'
import { site } from './data'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/anton'
import './App.css'

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
const categories = [
  { id: 'tomate', label: 'Tomate' },
  { id: 'crème', label: 'Crème' },
  { id: 'gourmande', label: 'Gourmande' },
]
const TABLE_STEP = 40
const VISIBLE_OFFSETS = [-1, 0, 1]
const wrapIndex = (index, length) => length ? ((index % length) + length) % length : 0

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('tomate')
  const [position, setPosition] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [pizzaOpen, setPizzaOpen] = useState(false)
  const [decodedImage, setDecodedImage] = useState(null)
  const dragStart = useRef(null)
  const positionRef = useRef(0)
  const targetRef = useRef(0)
  const animationRef = useRef(null)
  const { brand, navigation, hero, highlights, pizzas, menu, story, visit, footer } = site
  const categoryPizzas = Object.entries(pizzas).filter(([, pizza]) => pizza.category === category)
  const virtualIndex = Math.round(position)
  const currentIndex = wrapIndex(virtualIndex, categoryPizzas.length)
  const currentPizza = categoryPizzas[currentIndex]?.[1]
  const currentImage = currentPizza?.image ?? pizzas.margarita.image
  const ingredients = currentPizza?.description.split(',').map((item) => item.trim().replace(/\.$/, '')) ?? []

  useEffect(() => {
    let active = true
    setDecodedImage(null)

    if (!currentImage) return () => { active = false }

    const image = new Image()
    image.src = currentImage
    image.decode().then(() => {
      if (active) setDecodedImage(currentImage)
    }).catch((error) => {
      console.error(`Impossible de charger l’image ${currentImage}`, error)
    })

    return () => { active = false }
  }, [currentImage])

  useEffect(() => () => cancelAnimationFrame(animationRef.current), [])

  const updatePosition = (nextPosition) => {
    positionRef.current = nextPosition
    setPosition(nextPosition)
  }

  const animateTo = (target) => {
    cancelAnimationFrame(animationRef.current)
    targetRef.current = target
    const start = positionRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || start === target) {
      updatePosition(target)
      return
    }

    const startedAt = performance.now()
    const duration = Math.min(650, 400 + Math.abs(target - start) * 100)
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      updatePosition(start + (target - start) * eased)
      if (progress < 1) animationRef.current = requestAnimationFrame(tick)
    }
    animationRef.current = requestAnimationFrame(tick)
  }

  const goToPizza = (direction) => {
    if (dragStart.current) return
    animateTo(targetRef.current + direction)
    setPizzaOpen(false)
  }

  const changeCategory = (nextCategory) => {
    if (nextCategory === category) return
    cancelAnimationFrame(animationRef.current)
    dragStart.current = null
    setIsDragging(false)
    setCategory(nextCategory)
    targetRef.current = 0
    updatePosition(0)
    setPizzaOpen(false)
  }

  const startTableDrag = (event) => {
    if (event.button !== 0 || categoryPizzas.length < 2) return
    cancelAnimationFrame(animationRef.current)
    event.currentTarget.setPointerCapture(event.pointerId)
    const mobile = window.matchMedia('(max-width: 600px)').matches
    dragStart.current = { coordinate: mobile ? event.clientX : event.clientY, position: positionRef.current, mobile }
    setIsDragging(true)
  }

  const moveTable = (event) => {
    if (!dragStart.current) return
    const coordinate = dragStart.current.mobile ? event.clientX : event.clientY
    const delta = coordinate - dragStart.current.coordinate
    updatePosition(dragStart.current.position - delta / (dragStart.current.mobile ? 120 : 180))
    setPizzaOpen(false)
  }

  const stopTableDrag = (event) => {
    if (!dragStart.current) return
    const coordinate = dragStart.current.mobile ? event.clientX : event.clientY
    const delta = coordinate - dragStart.current.coordinate
    const finalPosition = dragStart.current.position - delta / (dragStart.current.mobile ? 120 : 180)
    dragStart.current = null
    setIsDragging(false)
    updatePosition(finalPosition)
    animateTo(Math.round(finalPosition))
  }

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
          <div className="pizza-table-stage">
            <div className="pizza-stage-copy">
              <div className="pizza-filter-bar">
                <span className="pizza-filter-label">CHOISISSEZ VOTRE BASE</span>
                <div className="pizza-filters" role="group" aria-label="Filtrer les pizzas par base">
                  {categories.map((item) => (
                    <button
                      className={category === item.id ? 'pizza-filter is-active' : 'pizza-filter'}
                      type="button"
                      key={item.id}
                      aria-pressed={category === item.id}
                      disabled={!Object.values(pizzas).some((pizza) => pizza.category === item.id)}
                      onClick={() => changeCategory(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pizza-details" aria-live="polite">
                <span className="pizza-kicker">LA SÉLECTION DU MOMENT</span>
                <h3>{currentPizza?.name ?? 'AUCUNE PIZZA DISPONIBLE'}</h3>
                {currentPizza && <span className="pizza-price">{currentPizza.price} €</span>}
                <p>{currentPizza?.description ?? 'Choisissez une autre base pour découvrir nos pizzas.'}</p>
              </div>
              <button className="pizza-open-button" type="button" aria-expanded={pizzaOpen} disabled={!currentPizza} onClick={() => setPizzaOpen(!pizzaOpen)}>
                {pizzaOpen ? 'Refermer la pizza' : 'Voir la pizza'} <Arrow />
              </button>
              <div className="pizza-controls">
                <button type="button" aria-label="Pizza précédente" disabled={categoryPizzas.length < 2} onClick={() => goToPizza(-1)}>←</button>
                <span>{String(categoryPizzas.length ? currentIndex + 1 : 0).padStart(2, '0')} <i>/</i> {String(categoryPizzas.length).padStart(2, '0')}</span>
                <button type="button" aria-label="Pizza suivante" disabled={categoryPizzas.length < 2} onClick={() => goToPizza(1)}>→</button>
              </div>
              <span className="table-caption" aria-hidden="true">FATTO CON AMORE <b>✳</b></span>
            </div>
            <div
              className={isDragging ? 'pizza-table-interaction is-dragging' : 'pizza-table-interaction'}
              onPointerDown={startTableDrag}
              onPointerMove={moveTable}
              onPointerUp={(event) => stopTableDrag(event)}
              onPointerCancel={(event) => stopTableDrag(event)}
              style={{ '--table-rotation': `${position * TABLE_STEP}deg` }}
              role="group"
              aria-label="Table de pizzas. Faites glisser pour parcourir la carte."
            >
              <div className="pizza-tablecloth" aria-hidden="true"></div>
              <div className="pizza-orbit">
                {categoryPizzas.length > 0 && VISIBLE_OFFSETS.map((offset) => {
                  const itemIndex = virtualIndex + offset
                  const index = wrapIndex(itemIndex, categoryPizzas.length)
                  const [pizzaId, pizza] = categoryPizzas[index]
                  const angleDegrees = (itemIndex - position) * TABLE_STEP
                  const angle = angleDegrees * Math.PI / 180
                  const isCurrent = offset === 0
                  const image = isCurrent
                    ? (decodedImage === currentImage ? currentImage : '/pizza-fallback.svg')
                    : (pizza.image ?? pizzas.margarita.image)

                  return (
                    <div
                      className={`pizza-orbit-item${isCurrent ? ' is-current' : ''}${isCurrent && pizzaOpen ? ' is-open' : ''}`}
                      key={`${itemIndex}-${pizzaId}`}
                      style={{
                        '--orbit-sin': Math.sin(angle),
                        '--orbit-cos': Math.cos(angle),
                        '--pizza-opacity': Math.max(0, Math.min(1, (60 - Math.abs(angleDegrees)) / 20)),
                      }}
                      aria-hidden={!isCurrent}
                    >
                      <img src={image} alt={isCurrent ? pizza.imageAlt : ''} draggable="false" />
                      {isCurrent && pizzaOpen && (
                        <div className="pizza-ingredients" aria-label={`Ingrédients : ${ingredients.join(', ')}`}>
                          {ingredients.map((ingredient, ingredientIndex) => (
                            <span
                              className="ingredient-sprite"
                              key={`${ingredient}-${ingredientIndex}`}
                              style={{
                                '--ingredient-x': `${Math.cos((ingredientIndex / ingredients.length) * Math.PI * 2) * 118}px`,
                                '--ingredient-y': `${Math.sin((ingredientIndex / ingredients.length) * Math.PI * 2) * 118}px`,
                              }}
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            <span className="table-drag-hint" aria-hidden="true">FAITES GLISSER POUR TOURNER <b>↕</b></span>
          </div>
          <div className="full-menu" id="toute-la-carte">
            <div><span className="small-label">{menu.moreLabel}</span><h3>{menu.moreTitle}</h3></div>
            <div className="menu-list">{[...menu.featured, ...menu.more].map((pizzaId) => {
              const pizza = pizzas[pizzaId]

              return <div className="menu-list-item" key={pizzaId}><div><strong>{pizza.name}</strong><p>{pizza.description}</p></div><span>{pizza.price} €</span></div>
            })}</div>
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
