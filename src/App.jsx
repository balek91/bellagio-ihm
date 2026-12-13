import { useEffect, useRef, useState } from 'react'
import { site } from './data/index.js'
import Account from './Account.jsx'
import Contact, { prefillEventForm } from './Contact.jsx'
import ScrollPizza from './ScrollPizza.jsx'
import { callbackError } from './supabase.js'
import { siFacebook, siInstagram, siTiktok } from 'simple-icons/icons'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/anton'
import './App.css'

const MenuArrow = ({ up = false, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={up ? 'M12 19V5m-6 6 6-6 6 6' : 'M12 5v14m-6-6 6 6 6-6'} />
  </svg>
)
const socialIcons = { facebook: siFacebook, instagram: siInstagram, tiktok: siTiktok }
const Brand = ({ brand, footer = false }) => (
  <a className={footer ? 'brand footer-brand' : 'brand'} href="#accueil" aria-label={brand.homeLabel}>
    <img className="brand-logo" src={footer ? '/images/logo/logo%20jaune%20bellagio.png' : '/images/logo/logo%20vert%20bellagio.png'} alt="" />
    <span className="brand-name">CAMION {brand.name}<small>{brand.subtitle}</small></span>
  </a>
)
const categories = [
  { id: 'tomate', label: 'Base Tomate' },
  { id: 'crème', label: 'Base Crème' },
  { id: 'speciale', label: 'Spéciale' },
  { id: 'dessert', label: 'Desserts' },
]
const PizzaDetails = ({ pizza }) => (
  <>
    <h3>{pizza?.name ?? 'AUCUN PRODUIT DISPONIBLE'}</h3>
    {pizza && <span className="pizza-price">{pizza.price} €</span>}
    <p>{pizza?.description ?? 'Choisissez une autre catégorie pour découvrir notre carte.'}</p>
  </>
)
const MenuCategory = ({ id, label, count, isOpen, onToggle, children }) => (
  <section className="menu-category">
    <h4>
      <button className="menu-category-trigger" type="button" aria-expanded={isOpen} aria-controls={`menu-category-${id}`} onClick={onToggle}>
        <span className="menu-category-title">{label}</span>
        <span className="menu-category-count">{count}</span>
        <span className="menu-category-toggle" aria-hidden="true">
          <MenuArrow up={isOpen} />
        </span>
      </button>
    </h4>
    <div className="menu-category-content" id={`menu-category-${id}`} hidden={!isOpen}>{children}</div>
  </section>
)
const weekdayIndexes = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}
const isLocationOpen = (location, now) => {
  const parisTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const weekday = weekdayIndexes[parisTime.find((part) => part.type === 'weekday')?.value]
  const hour = Number(parisTime.find((part) => part.type === 'hour')?.value)
  const minute = Number(parisTime.find((part) => part.type === 'minute')?.value)
  const currentMinutes = hour * 60 + minute

  return location.openDays.includes(weekday)
    && currentMinutes >= timeToMinutes(location.opensAt)
    && currentMinutes < timeToMinutes(location.closesAt)
}
const TABLE_STEP = 40
const VISIBLE_OFFSETS = [-1, 0, 1]
const wrapIndex = (index, length) => length ? ((index % length) + length) % length : 0

const handleImageError = (event) => {
  const image = event.currentTarget
  const source = image.getAttribute('src')
  console.error(`Impossible de charger l’image ${source}`)
  if (source !== '/pizza-fallback.svg') {
    image.classList.add('pizza-image-fallback')
    image.src = '/pizza-fallback.svg'
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('tomate')
  const [openMenuCategory, setOpenMenuCategory] = useState('tomate')
  const [now, setNow] = useState(() => new Date())
  const [position, setPosition] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [pizzaOpen, setPizzaOpen] = useState(false)
  const dragStart = useRef(null)
  const positionRef = useRef(0)
  const targetRef = useRef(0)
  const animationRef = useRef(null)
  const contactFormRef = useRef(null)
  const { brand, navigation, hero, highlights, pizzas, menu, story, visit, footer, legal, contact } = site
  const categoryPizzas = Object.entries(pizzas).filter(([, pizza]) => pizza.category === category)
  const fullMenuPizzas = [...menu.featured, ...menu.more].map((pizzaId) => [pizzaId, pizzas[pizzaId]])
  const menuCategories = categories.map(({ id, label }) => ({
    id,
    label,
    pizzas: fullMenuPizzas.filter(([, pizza]) => pizza.category === id),
  })).filter(({ pizzas: categoryMenu }) => categoryMenu.length > 0)
  const visitGroups = visit.locations.reduce((groups, location) => {
    let group = groups.find(({ days }) => days === location.days)
    if (!group) {
      group = { days: location.days, openDays: location.openDays, locations: [] }
      groups.push(group)
    }
    group.locations.push(location)
    return groups
  }, []).sort((first, second) => Math.min(...first.openDays) - Math.min(...second.openDays))
    .map((group) => ({
      ...group,
      locations: group.locations.sort((first, second) => timeToMinutes(first.opensAt) - timeToMinutes(second.opensAt)),
    }))
  const virtualIndex = Math.round(position)
  const currentIndex = wrapIndex(virtualIndex, categoryPizzas.length)
  const currentPizza = categoryPizzas[currentIndex]?.[1]
  const ingredients = currentPizza?.description.split(',').map((item) => item.trim().replace(/\.$/, '')) ?? []

  useEffect(() => () => cancelAnimationFrame(animationRef.current), [])

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(intervalId)
  }, [])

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
        <Brand brand={brand} />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? navigation.close : navigation.open} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'navigation is-open' : 'navigation'} id="navigation" aria-label={navigation.label}>
          {navigation.links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          <a className="nav-cta" href={brand.phoneLink}>
            {navigation.call}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.82a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.86.57 2.82.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </nav>
        {navigation.showAccount && <Account />}
      </header>

      <main>
        {callbackError && <p className="auth-callback-error" role="alert">Connexion impossible : {callbackError} <a href="#connexion">Réessayer</a></p>}
        <section className="hero" id="accueil">
          <div className="hero-copy">
            <div className="eyebrow light">{hero.eyebrow}</div>
            <h1>{hero.title}<br /><em>{hero.accent}</em></h1>
            <p>{hero.description}</p>
            <div className="hero-actions">
              <a className="button button-yellow" href="#carte">{hero.primary}</a>
              <a className="button button-outline-light" href="#emplacements">{hero.secondary}</a>
            </div>
            <p className="hero-event">{hero.eventDescription}</p>
            <a className="button button-yellow hero-event-button" href="#contact" onClick={() => prefillEventForm(contactFormRef.current)}>{hero.eventLink}</a>
            <div className="hero-bottom"><span>{hero.bottomLeft}</span><span>{hero.bottomRight}</span></div>
          </div>
          <div className="hero-image" role="img" aria-label={hero.imageAlt} style={{ backgroundImage: `url("${hero.image}"), url("/pizza-fallback.svg")` }}>
            <div className="hero-image-shade"></div>
            <img className="hero-logo" src="/images/logo/logo%20sans%20fond%202.png" alt="" />
            <span className="image-caption">{hero.imageCaption}</span>
          </div>
        </section>

        <div className="ribbon" role="img" aria-label={highlights.join(' · ')}>
          <div className="ribbon-inner" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="ribbon-group" key={copy}>
                {highlights.map((item) => (
                  <span className="ribbon-item" key={item}>
                    {item}
                    <img src="/images/logo/logo%20vert%20bellagio.png" alt="" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="menu-section section" id="carte">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{menu.eyebrow}</div>
              <h2>{menu.title}<br /><span>{menu.accent}</span></h2>
            </div>
          </div>
          <div className="seasonal-pizza">
            <div className="seasonal-pizza-visual">
              <img src={menu.seasonal.image} alt={menu.seasonal.imageAlt} loading="lazy" decoding="async" onError={handleImageError} />
              <ul className="pizza-ingredients seasonal-pizza-ingredients" aria-label="Ingrédients">
                {menu.seasonal.ingredients.map((ingredient, ingredientIndex) => (
                  <li
                    className="ingredient-sprite"
                    key={ingredient}
                    style={{
                      '--ingredient-x': `calc(${Math.cos((ingredientIndex / menu.seasonal.ingredients.length) * Math.PI * 2)} * var(--ingredient-radius))`,
                      '--ingredient-y': `calc(${Math.sin((ingredientIndex / menu.seasonal.ingredients.length) * Math.PI * 2)} * var(--ingredient-radius))`,
                    }}
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
            <div className="seasonal-pizza-copy">
              <div className="eyebrow">LA PIZZA DU MOMENT</div>
              <h3>{menu.seasonal.name}</h3>
              <span className="seasonal-pizza-price">{menu.seasonal.price} €</span>
            </div>
          </div>
          <div className="pizza-table-stage" id="carte-interactive">
            <div className="eyebrow light pizza-filter-eyebrow">{menu.interactiveEyebrow}</div>
            <div className="pizza-stage-copy">
              <div className="pizza-filter-bar">
                <h3 className="pizza-filter-title">{menu.interactiveTitle}</h3>
                <span className="pizza-filter-label">CHOISISSEZ VOTRE CATÉGORIE</span>
                <div className="pizza-filters" role="group" aria-label="Filtrer la carte par catégorie">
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
              <div className="pizza-details">
                {Object.entries(pizzas).map(([id, pizza]) => (
                  <div className="pizza-details-measure" key={id} aria-hidden="true">
                    <PizzaDetails pizza={pizza} />
                  </div>
                ))}
                <div className="pizza-details-current" aria-live="polite">
                  <PizzaDetails pizza={currentPizza} />
                </div>
              </div>
              <button className="pizza-open-button" type="button" aria-expanded={pizzaOpen} disabled={!currentPizza} onClick={() => setPizzaOpen(!pizzaOpen)}>
                {category === 'dessert' ? (pizzaOpen ? 'Refermer le dessert' : 'Voir le dessert') : (pizzaOpen ? 'Refermer la pizza' : 'Voir la pizza')}
              </button>
              <div className="pizza-controls">
                <button type="button" aria-label={category === 'dessert' ? 'Dessert précédent' : 'Pizza précédente'} disabled={categoryPizzas.length < 2} onClick={() => goToPizza(-1)}><MenuArrow className="pizza-arrow-left" /></button>
                <span>{String(categoryPizzas.length ? currentIndex + 1 : 0).padStart(2, '0')} <i>/</i> {String(categoryPizzas.length).padStart(2, '0')}</span>
                <button type="button" aria-label={category === 'dessert' ? 'Dessert suivant' : 'Pizza suivante'} disabled={categoryPizzas.length < 2} onClick={() => goToPizza(1)}><MenuArrow className="pizza-arrow-right" /></button>
              </div>
            </div>
            <div
              className={`pizza-table-interaction${isDragging ? ' is-dragging' : ''}${pizzaOpen ? ' is-open' : ''}`}
              onPointerDown={startTableDrag}
              onPointerMove={moveTable}
              onPointerUp={(event) => stopTableDrag(event)}
              onPointerCancel={(event) => stopTableDrag(event)}
              style={{ '--table-rotation': `${position * TABLE_STEP}deg` }}
              role="group"
              aria-label={category === 'dessert' ? 'Table de desserts. Faites glisser pour parcourir la carte.' : 'Table de pizzas. Faites glisser pour parcourir la carte.'}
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
                  const image = pizza.image ?? pizzas.margarita.image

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
                      <img src={image} alt={isCurrent ? pizza.imageAlt : ''} draggable="false" decoding="async" onError={handleImageError} />
                      {isCurrent && pizzaOpen && (
                        <div className="pizza-ingredients" aria-label={`Ingrédients : ${ingredients.join(', ')}`}>
                          {ingredients.map((ingredient, ingredientIndex) => (
                            <span
                              className="ingredient-sprite"
                              key={`${ingredient}-${ingredientIndex}`}
                              style={{
                                '--ingredient-x': `calc(${Math.cos((ingredientIndex / ingredients.length) * Math.PI * 2)} * var(--ingredient-radius))`,
                                '--ingredient-y': `calc(${Math.sin((ingredientIndex / ingredients.length) * Math.PI * 2)} * var(--ingredient-radius))`,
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
            <div className="full-menu-heading">
              <span className="small-label">{menu.moreLabel}</span>
              <h3>{menu.moreTitle}</h3>
              <img className="full-menu-truck" src="/images/logo/bellagio_camion_fumee_arriere_realiste_96f.webp" alt="Camion Bellagio en mouvement" />
            </div>
            <div className="menu-categories">
              {menuCategories.map(({ id, label, pizzas: categoryMenu }) => {
                const isOpen = openMenuCategory === id

                return (
                  <MenuCategory key={id} id={id} label={label} count={`${categoryMenu.length} ${id === 'dessert' ? 'desserts' : 'pizzas'}`} isOpen={isOpen} onToggle={() => setOpenMenuCategory(isOpen ? null : id)}>
                    <div className="menu-list">
                      {categoryMenu.map(([pizzaId, pizza]) => (
                        <div className="menu-list-item" key={pizzaId}>
                          <div><strong>{pizza.name}</strong><p>{pizza.description}</p></div>
                          <span>{pizza.price} €</span>
                        </div>
                      ))}
                    </div>
                  </MenuCategory>
                )
              })}
              <MenuCategory id="boissons" label="Boissons" count={`${menu.drinks.reduce((total, group) => total + group.items.length, 0)} boissons`} isOpen={openMenuCategory === 'boissons'} onToggle={() => setOpenMenuCategory(openMenuCategory === 'boissons' ? null : 'boissons')}>
                {menu.drinks.map((group) => (
                  <section className="menu-drink-group" key={group.label}>
                    <h5>{group.label}</h5>
                    <div className="menu-list">
                      {group.items.map((drink) => (
                        <div className="menu-list-item" key={drink.name}>
                          <strong>{drink.name}</strong>
                          <span>{drink.price.toLocaleString('fr-FR')} €</span>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </MenuCategory>
            </div>
          </div>
          <p className="menu-note">{menu.note}</p>
        </section>

        <section className="story" id="histoire">
          <div className="story-image">
            <img className="story-photo" src={story.image} alt={story.imageAlt} loading="lazy" decoding="async" onError={handleImageError} />
            <span>{story.imageCaption}</span>
          </div>
          <div className="story-copy">
            <div className="eyebrow light">{story.eyebrow}</div>
            <h2>{story.title}<br /><em>{story.accent}</em></h2>
            <p>{story.description}</p>
            <a className="button button-yellow" href="#emplacements">{story.link}</a>
          </div>
        </section>

        <section className="visit section" id="emplacements">
          <div className="visit-heading"><div className="eyebrow">{visit.eyebrow}</div><h2>{visit.title}<br /><span>{visit.accent}</span></h2><p>{visit.description}</p></div>
          <div className="visit-days">
            {visitGroups.map((group) => (
              <section className="visit-day-group" key={group.days}>
                <h3 className="visit-day-heading">{group.days}</h3>
                <div className="visit-locations">
                  {group.locations.map((location) => {
                    const isOpen = isLocationOpen(location, now)

                    return (
                      <article className="visit-card" key={location.city}>
                        <div className="visit-card-top">
                          <h4>{location.city}</h4>
                          <span
                            className={`visit-status ${isOpen ? 'is-open' : 'is-closed'}`}
                            role="img"
                            aria-label={isOpen ? 'Ouvert actuellement' : 'Fermé actuellement'}
                          />
                        </div>
                        <p className="visit-address">{location.address.map((line) => <span key={line}>{line}</span>)}<span>{location.postcode}</span></p>
                        <a className="visit-phone" href={brand.phoneLink}>Tel : {brand.phone}</a>
                        <div className="visit-hours"><strong>{location.hours}</strong></div>
                        <p className="hours-note">{visit.note}</p>
                        <a className="button button-green" href={location.mapLink} target="_blank" rel="noreferrer">{visit.directions}</a>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>

        <Contact brand={brand} contact={contact} formRef={contactFormRef} />
      </main>

      <ScrollPizza image={pizzas.margarita.image} />
      <footer className="footer">
        <div className="footer-main">
          <div><Brand brand={brand} footer /></div>
          <div className="footer-contact"><span>{footer.callLabel}</span><a href={brand.phoneLink}>{brand.phone}</a></div>
          <a className="footer-top" href="#accueil">{footer.backToTop} ↑</a>
        </div>
        <nav className="footer-social" aria-label="Réseaux sociaux">
          <span>{footer.socialLabel}</span>
          {footer.socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} (nouvel onglet)`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialIcons[link.icon].path} /></svg>
            </a>
          ))}
        </nav>
        <nav className="footer-legal" aria-label="Informations légales">
          {legal.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="footer-bottom"><span>{footer.copyright}</span><span>{footer.signoff}</span></div>
      </footer>
    </>
  )
}

export default App
