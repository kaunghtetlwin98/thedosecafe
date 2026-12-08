import { useRef, useState } from 'react'
import {
  ChevronUp,
  Clock3,
  Facebook,
  Globe2,
  Mail,
  MapPin,
  Music2,
  Phone,
} from 'lucide-react'
import {
  languageOptions,
  localize,
} from '../data/ui.js'
import { Modal } from './Modal.jsx'

export function ShopMark({ shop, language }) {
  return (
    <a
      href="#top"
      className="shop-mark inline-flex items-center"
    >
      <img
        src={shop.logo}
        alt=""
        width="44"
        height="44"
      />

      <span className="min-w-0">
        <strong>{localize(shop.wordmark, language)}</strong>
        <small>{localize(shop.brandLine, language)}</small>
      </span>
    </a>
  )
}

export function Header({
  shop,
  language,
  setLanguage,
  text,
  headerRef,
}) {
  return (
    <header className="masthead" ref={headerRef}>
      <div className="masthead-inner container-shell flex items-center justify-between gap-3">
        <ShopMark shop={shop} language={language} />

        <div className="header-actions flex items-center">
          <a
            className="visit-link inline-flex items-center gap-2"
            href="#visit"
          >
            <MapPin size={16} aria-hidden="true" />
            {text.visit}
          </a>

          <div
            className="language-switch flex items-center"
            role="group"
            aria-label={text.language}
          >
            <Globe2
              className="language-icon"
              size={16}
              aria-hidden="true"
            />

            {languageOptions.map(({ id, label, name }) => (
              <button
                key={id}
                type="button"
                lang={id}
                aria-label={name}
                aria-pressed={id === language}
                onClick={() => setLanguage(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export function Hero({ shop, language }) {
  const {
    headline = shop.tagline,
    location = shop.shortAddress,
  } = shop.hero ?? {}

  return (
    <section
      className="hero container-shell"
      aria-labelledby="cafe-name"
    >
      <div className="hero-inner">
        <picture
          aria-hidden={!localize(shop.cover.alt, language)}
        >
          {shop.cover.mobile && (
            <source
              media="(max-width: 650px)"
              srcSet={shop.cover.mobile}
            />
          )}

          <img
            src={shop.cover.src}
            alt={localize(shop.cover.alt, language)}
            width="1920"
            height="640"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="hero-content relative">
          <h1 id="cafe-name" className="hero-headline">
            {localize(headline, language)}
          </h1>

          <p className="hero-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{localize(location, language)}</span>
          </p>

          <a
            href="#visit"
            className="hero-hours inline-flex items-center gap-2"
          >
            <Clock3 size={16} aria-hidden="true" />
            {localize(shop.hoursSummary, language)}
          </a>
        </div>
      </div>
    </section>
  )
}

const socialIcons = {
  TikTok: Music2,
  Facebook,
}

export function Footer({ shop, language, text }) {
  return (
    <footer
      id="visit"
      className="site-footer"
      aria-labelledby="visit-title"
    >
      <div className="container-shell">
        <div className="footer-intro">
          <h2 id="visit-title" lang="en">
            the dose <span>COFFEEHOUSE</span>
          </h2>

          <p>{localize(shop.tagline, language)}</p>
        </div>

        <div className="footer-grid grid">
          <div>
            <h3>
              <Clock3 aria-hidden="true" size={17} />
              {text.hours}
            </h3>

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
            <h3>
              <MapPin aria-hidden="true" size={17} />
              {text.address}
            </h3>

            <address>
              {localize(shop.address, language)}
            </address>

            {shop.mapsUrl && (
              <a href={shop.mapsUrl}>{text.directions}</a>
            )}
          </div>

          <div className="footer-contact">
            <h3>
              <Phone aria-hidden="true" size={17} />
              {text.contact}
            </h3>

            <div className="footer-contact-actions">
              {shop.phone && (
                <a
                  className="contact-link"
                  href={shop.phone.href}
                  aria-label={
                    text.callNow + ' ' + shop.phone.display
                  }
                >
                  <Phone size={17} aria-hidden="true" />
                  <span className="contact-label">
                    {shop.phone.display}
                  </span>
                </a>
              )}

              {shop.email && (
                <a
                  className="contact-link"
                  href={'mailto:' + shop.email}
                  aria-label={shop.email}
                >
                  <Mail size={17} aria-hidden="true" />
                  <span className="contact-label">
                    {shop.email}
                  </span>
                </a>
              )}

              {shop.socials.map(({ platform, url }) => {
                const Icon = socialIcons[platform]

                const label = (
                  <>
                    {Icon && (
                      <Icon size={17} aria-hidden="true" />
                    )}

                    <span
                      className={
                        Icon ? 'contact-label' : undefined
                      }
                    >
                      {platform}
                    </span>
                  </>
                )

                return url ? (
                  <a
                    key={platform}
                    className="footer-social"
                    href={url}
                    aria-label={platform}
                  >
                    {label}
                  </a>
                ) : (
                  <span
                    key={platform}
                    className="footer-social"
                  >
                    {label}
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <div className="footer-credit" lang="en">
          <p>© 2026 the dose coffeehouse</p>
          <p>digital menu by mikey</p>
        </div>
      </div>
    </footer>
  )
}

export function FloatingActions({
  shop,
  language,
  text,
  showTop,
}) {
  const [phoneOrderOpen, setPhoneOrderOpen] =
    useState(false)

  const [phoneOrigin, setPhoneOrigin] = useState(null)
  const phoneButton = useRef(null)

  function openPhoneDialog() {
    const bounds =
      phoneButton.current?.getBoundingClientRect()

    setPhoneOrigin(
      bounds
        ? {
            x: bounds.left + bounds.width / 2,
            y: bounds.top + bounds.height / 2,
          }
        : {
            x: window.innerWidth - 40,
            y: window.innerHeight - 40,
          },
    )

    setPhoneOrderOpen(true)
  }

  return (
    <>
      <div className="floating-actions">
        {shop.phone && (
          <button
            ref={phoneButton}
            type="button"
            className={
              'floating-button phone-floating-button ' +
              (phoneOrderOpen ? 'is-open' : '')
            }
            aria-label={text.orderByPhone}
            title={text.orderByPhone}
            aria-haspopup="dialog"
            aria-expanded={phoneOrderOpen}
            onClick={openPhoneDialog}
          >
            <Phone size={20} aria-hidden="true" />
          </button>
        )}

        {showTop && (
          <a
            href="#top"
            className="floating-button back-top"
            aria-label={text.top}
            title={text.top}
          >
            <ChevronUp size={22} aria-hidden="true" />
          </a>
        )}
      </div>

      {shop.phone && phoneOrderOpen && (
        <Modal
          className="phone-dialog"
          titleId="phone-order-title"
          closeLabel={text.closeDialog}
          origin={phoneOrigin}
          onClose={() => setPhoneOrderOpen(false)}
        >
          <div className="detail-content">
            <div className="section-icon phone-dialog-icon">
              <Phone size={22} aria-hidden="true" />
            </div>

            <h2 id="phone-order-title">
              {text.orderByPhone}
            </h2>

            <p>
              {localize(shop.hoursSummary, language)}
            </p>

            <p className="phone-number" lang="en">
              {shop.phone.display}
            </p>

            <a
              className="phone-call inline-flex items-center justify-center gap-2"
              href={shop.phone.href}
            >
              <Phone size={17} aria-hidden="true" />
              {text.callNow}
            </a>
          </div>
        </Modal>
      )}
    </>
  )
}