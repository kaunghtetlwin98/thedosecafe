import { useRef, useState } from 'react'
import { Check, ChevronDown, ChevronUp, Clock3, Facebook, Globe2, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { languageOptions, localize } from '../data/ui.js'
import { Modal } from './Modal.jsx'

export function ShopMark({ shop, language }) {
  return (
    <a href="#top" className="shop-mark inline-flex items-center">
      <img src={shop.logo} alt="" width="44" height="44" />
      <span className="min-w-0">
        <strong>{localize(shop.wordmark, language)}</strong>
        <small>{localize(shop.brandLine, language)}</small>
      </span>
    </a>
  )
}

function LanguageDropdown({ language, setLanguage, label }) {
  const summary = useRef(null)
  const current = languageOptions.find(({ id }) => id === language)

  return (
    <details className="language-dropdown"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return
        event.preventDefault()
        summary.current.focus()
        event.currentTarget.open = false
      }}>
      <summary ref={summary} aria-label={label + ' · ' + current.name}>
        <Globe2 size={17} aria-hidden="true" />
        <span lang={current.id}>{current.label}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </summary>
      <div className="language-dropdown-panel">
        {languageOptions.map(({ id, name }) => (
          <button key={id} type="button" lang={id} aria-pressed={id === language}
            onClick={(event) => {
              const dropdown = event.currentTarget.closest('details')
              setLanguage(id)
              summary.current.focus()
              dropdown.open = false
            }}>
            <span>{name}</span>
            {id === language && <Check size={16} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </details>
  )
}

export function Header({ shop, language, setLanguage, text, headerRef }) {
  return (
    <header className="masthead" ref={headerRef}>
      <div className="masthead-inner container-shell flex items-center justify-between gap-3">
        <ShopMark shop={shop} language={language} />
        <div className="header-actions flex items-center">
          <a className="visit-link inline-flex items-center gap-2" href="#visit">
            <MapPin size={16} aria-hidden="true" /> {text.visit}
          </a>
          <div className="language-switch flex items-center" role="group" aria-label={text.language}>
            <Globe2 className="language-icon" size={16} aria-hidden="true" />
            {languageOptions.map(({ id, label, name }) => (
              <button key={id} type="button" lang={id} aria-label={name} aria-pressed={id === language}
                onClick={() => setLanguage(id)}>
                {label}
              </button>
            ))}
          </div>
          <LanguageDropdown language={language} setLanguage={setLanguage} label={text.language} />
        </div>
      </div>
    </header>
  )
}

export function Hero({ shop, language }) {
  return (
    <section className="hero container-shell" aria-labelledby="cafe-name">
      <div className="hero-inner">
        <picture aria-hidden={!localize(shop.cover.alt, language)}>
          {shop.cover.mobile && <source media="(max-width: 650px)" srcSet={shop.cover.mobile} />}
          <img src={shop.cover.src} alt={localize(shop.cover.alt, language)} width="1920" height="640"
            fetchPriority="high" decoding="async" />
        </picture>
        <div className="hero-content relative">
          <div className="hero-location flex items-center gap-2">
            <MapPin size={15} aria-hidden="true" /> {localize(shop.shortAddress, language)}
          </div>
          <h1 id="cafe-name" lang='en'>{localize(shop.wordmark)} <em lang="en">{localize(shop.nameAccent)}</em></h1>
          <p>{localize(shop.tagline, language)}</p>
          <a href="#visit" className="hero-hours inline-flex items-center gap-2">
            <Clock3 size={16} aria-hidden="true" />
            {localize(shop.hoursSummary, language)}
          </a>
        </div>
      </div>
    </section>
  )
}

const socialIcons = { Instagram, Facebook }

export function Footer({ shop, language, text }) {
  return (
    <footer id="visit" className="site-footer" aria-labelledby="visit-title">
      <div className="container-shell footer-grid grid">
        <div>
          <ShopMark shop={shop} language={language} />
          <h2 id="visit-title">{text.visit}</h2>
          <p>{localize(shop.tagline, language)}</p>
        </div>
        <div>
          <h3><Clock3 aria-hidden="true" size={17} /> {text.hours}</h3>
          <dl>
            {shop.hours.map((entry, index) => (
              <div key={index}>
                <dt>{localize(entry.days, language)}</dt>
                <dd>{localize(entry.time, language)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3><MapPin aria-hidden="true" size={17} /> {text.address}</h3>
          <address>{localize(shop.address, language)}</address>
          {shop.mapsUrl && <a href={shop.mapsUrl}>{text.directions}</a>}
        </div>
        <div>
          <h3><Phone aria-hidden="true" size={17} /> {text.contact}</h3>
          {shop.phone && <a className="contact-link" href={shop.phone.href}>{shop.phone.display}</a>}
          {shop.email && <a className="contact-link" href={'mailto:' + shop.email}><Mail size={14} aria-hidden="true" /> {shop.email}</a>}
          {!!shop.socials.length && (
            <ul className="social-links flex flex-wrap" aria-label={text.socials}>
              {shop.socials.map(({ platform, url }) => {
                const Icon = socialIcons[platform]
                return <li key={platform}><a href={url}>{Icon && <Icon size={15} aria-hidden="true" />}{platform}</a></li>
              })}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}

export function FloatingActions({ shop, language, text, showTop }) {
  const [phoneOrderOpen, setPhoneOrderOpen] = useState(false)

  return (
    <>
      <div className="floating-actions">
        {shop.phone && (
          <button type="button" className="floating-button" aria-label={text.orderByPhone} title={text.orderByPhone}
            aria-haspopup="dialog" onClick={() => setPhoneOrderOpen(true)}>
            <Phone size={20} aria-hidden="true" />
          </button>
        )}
        {showTop && (
          <a href="#top" className="floating-button back-top" aria-label={text.top} title={text.top}>
            <ChevronUp size={22} aria-hidden="true" />
          </a>
        )}
      </div>
      {shop.phone && phoneOrderOpen && (
        <Modal className="phone-dialog" titleId="phone-order-title" closeLabel={text.closeDialog}
          onClose={() => setPhoneOrderOpen(false)}>
          <div className="detail-content">
            <div className="section-icon"><Phone size={22} aria-hidden="true" /></div>
            <h2 id="phone-order-title">{text.orderByPhone}</h2>
            <p>{localize(shop.hoursSummary, language)}</p>
            <p className="phone-number" lang='en'>{shop.phone.display}</p>
            <a className="phone-call inline-flex items-center justify-center gap-2" href={shop.phone.href}>
              <Phone size={17} aria-hidden="true" /> {text.callNow}
            </a>
          </div>
        </Modal>
      )}
    </>
  )
}
