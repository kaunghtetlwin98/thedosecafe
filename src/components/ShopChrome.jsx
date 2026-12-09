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

function WeChatMark({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M11.4 2.9c-4.7 0-8.5 2.9-8.5 6.5 0 1.8 1.1 3.5 2.9 4.6L5 17.2l3.7-1.7c.9.3 1.8.4 2.8.4 4.7 0 8.5-2.9 8.5-6.5s-3.9-6.5-8.6-6.5Z"
      />
      <path
        fill="currentColor"
        d="M16.5 11.1c-3.2 0-5.8 1.9-5.8 4.3s2.6 4.3 5.8 4.3c.7 0 1.4-.1 2-.3l2.2 1.2-.5-2.2c1.3-.8 2.1-1.8 2.1-3 0-2.4-2.6-4.3-5.8-4.3Z"
      />
      <g fill="var(--accent, #262626)">
        <circle cx="8.1" cy="8.7" r=".8" />
        <circle cx="13" cy="8.7" r=".8" />
        <circle cx="15" cy="15.3" r=".55" />
        <circle cx="18" cy="15.3" r=".55" />
      </g>
    </svg>
  )
}

function WeChatQr({ src, alt, placeholder }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="wechat-qr-frame">
      {failed ? (
        <div className="wechat-qr-placeholder" role="img" aria-label={alt}>
          <WeChatMark size={44} />
          <span>{placeholder}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width="480"
          height="480"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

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

export function Footer({
  shop,
  language,
  text,
  showTop,
  footerRef,
  footerActionsAttached,
}) {
  return (
    <footer
      id="visit"
      ref={footerRef}
      className={
        'site-footer ' +
        (footerActionsAttached ? 'has-attached-actions' : '')
      }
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

      <div className="footer-action-dock">
        <FloatingActions
          shop={shop}
          language={language}
          text={text}
          showTop={showTop}
          footerActionsAttached={footerActionsAttached}
        />
      </div>

    </footer>
  )
}

export function FloatingActions({
  shop,
  language,
  text,
  showTop,
  footerActionsAttached = false,
}) {
  const [phoneOrderOpen, setPhoneOrderOpen] =
    useState(false)
  const [wechatOpen, setWechatOpen] = useState(false)

  const [phoneOrigin, setPhoneOrigin] = useState(null)
  const [wechatOrigin, setWechatOrigin] = useState(null)
  const phoneButton = useRef(null)
  const wechatButton = useRef(null)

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

  function openWechatDialog() {
    const bounds = wechatButton.current?.getBoundingClientRect()

    setWechatOrigin(
      bounds
        ? {
            x: bounds.left + bounds.width / 2,
            y: bounds.top + bounds.height / 2,
          }
        : { x: window.innerWidth - 40, y: window.innerHeight - 155 },
    )

    setWechatOpen(true)
  }

  return (
    <>
      <div
        className={
          'floating-actions ' +
          (footerActionsAttached ? 'is-footer-attached' : '')
        }
      >
        {shop.wechat?.qrImage && (
          <button
            ref={wechatButton}
            type="button"
            className={
              'floating-button wechat-floating-button ' +
              (wechatOpen ? 'is-open' : '')
            }
            aria-label={text.wechat}
            title={text.wechat}
            aria-haspopup="dialog"
            aria-expanded={wechatOpen}
            onClick={openWechatDialog}
          >
            <WeChatMark />
          </button>
        )}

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

      {shop.wechat?.qrImage && wechatOpen && (
        <Modal
          className="wechat-dialog"
          titleId="wechat-connect-title"
          closeLabel={text.closeDialog}
          origin={wechatOrigin}
          onClose={() => setWechatOpen(false)}
        >
          <div className="wechat-content">
            <h2 id="wechat-connect-title">{text.wechatTitle}</h2>
            <p className="wechat-description">{text.wechatDescription}</p>
            <WeChatQr
              src={shop.wechat.qrImage}
              alt={text.wechatQrAlt}
              placeholder={text.wechatQrPlaceholder}
            />
            <p className="wechat-cafe-name">
              {localize(shop.wechat.displayName, language) || text.wechatCafeName}
            </p>
          </div>
        </Modal>
      )}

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
