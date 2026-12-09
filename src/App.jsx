import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Search } from 'lucide-react'
import {
  Footer,
  Header,
  Hero,
} from './components/ShopChrome.jsx'
import {
  MenuControls,
  MenuSection,
} from './components/Menu.jsx'
import shop from './data/shop.json'
import menu from './data/menu.json'
import { localize, strings } from './data/ui.js'

const languageKey = 'cafe-menu-language'

const theme = Object.fromEntries(
  Object.entries(shop.theme).map(([key, value]) => [
    '--' +
      key.replace(
        /[A-Z]/g,
        (letter) => '-' + letter.toLowerCase(),
      ),
    value,
  ]),
)

function getLanguage() {
  try {
    const stored = localStorage.getItem(languageKey)

    if (Object.hasOwn(strings, stored)) {
      return stored
    }
  } catch {
    // The menu remains usable when storage is blocked.
  }

  return shop.defaultLanguage
}

function normalize(text) {
  return text
    .normalize('NFC')
    .toLocaleLowerCase()
    .replace(/\s+/gu, ' ')
    .trim()
}

function searchMenu(query) {
  const terms = normalize(query)
    .split(' ')
    .filter(Boolean)

  return menu.categories.flatMap((category) => {
    const items = menu.items.filter((item) => {
      if (item.category !== category.id) return false

      const corpus = normalize(
        [
          ...Object.values(category.name),
          ...Object.values(item.name),
          ...Object.values(item.description),
        ].join(' '),
      )

      return terms.every((term) =>
        corpus.includes(term),
      )
    })

    return items.length ? [{ category, items }] : []
  })
}

export default function App() {
  const [language, setLanguage] =
    useState(getLanguage)

  const [query, setQuery] = useState('')

  const [active, setActive] = useState(
    menu.categories[0]?.id,
  )

  const [showTop, setShowTop] = useState(false)
  const [footerActionsAttached, setFooterActionsAttached] = useState(false)

  const appRef = useRef(null)
  const headerRef = useRef(null)
  const controlsRef = useRef(null)
  const footerRef = useRef(null)
  const actionsAnchorRef = useRef(null)

  const text = strings[language]

  const sections = useMemo(
    () => searchMenu(query),
    [query],
  )

  useEffect(() => {
    document.documentElement.lang = language

    document.title =
      localize(shop.name, language) +
      ' · ' +
      strings[language].menuTitle

    try {
      localStorage.setItem(languageKey, language)
    } catch {
      // Keep the language for this page if storage is blocked.
    }
  }, [language])

  useEffect(() => {
    const header = headerRef.current
    const controls = controlsRef.current
    const app = appRef.current

    if (!header || !controls || !app) {
      return undefined
    }

    let frame = 0

    function getHeadings() {
      return sections
        .map(({ category }) =>
          document.getElementById(
            'menu-' + category.id,
          ),
        )
        .filter(Boolean)
    }

    function update() {
      const stickyHeight =
        header.offsetHeight + controls.offsetHeight

      let current = sections[0]?.category.id

      for (const heading of getHeadings()) {
        if (
          heading.getBoundingClientRect().top >
          stickyHeight + 45
        ) {
          break
        }

        current = heading.id.slice(
          'menu-'.length,
        )
      }

      const footerTop =
        footerRef.current?.getBoundingClientRect().top ?? Infinity
      const actionAnchor = actionsAnchorRef.current
      const actionsGap = actionAnchor
        ? Number.parseFloat(getComputedStyle(actionAnchor).bottom) || 16
        : 16
      const actionsBoundary = actionAnchor
        ? actionAnchor.getBoundingClientRect().bottom + actionsGap
        : window.innerHeight
      const mobileViewport =
        window.matchMedia('(max-width: 639px)').matches
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current =
          sections.at(-1)?.category.id
      }

      setActive(current)
      setShowTop(window.scrollY > 460)
      setFooterActionsAttached(
        mobileViewport &&
          footerTop <= actionsBoundary,
      )
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    function measureLayout() {
      app.style.setProperty(
        '--header-height',
        header.offsetHeight + 'px',
      )

      app.style.setProperty(
        '--controls-height',
        controls.offsetHeight + 'px',
      )

      scheduleUpdate()
    }

    const resizeObserver =
      new ResizeObserver(measureLayout)

    resizeObserver.observe(header)
    resizeObserver.observe(controls)
    resizeObserver.observe(document.body)

    measureLayout()

    window.addEventListener(
      'scroll',
      scheduleUpdate,
      { passive: true },
    )

    window.addEventListener(
      'resize',
      measureLayout,
      { passive: true },
    )

    window.addEventListener(
      'orientationchange',
      measureLayout,
    )

    window.visualViewport?.addEventListener(
      'resize',
      measureLayout,
    )

    return () => {
      window.removeEventListener(
        'scroll',
        scheduleUpdate,
      )

      window.removeEventListener(
        'resize',
        measureLayout,
      )

      window.removeEventListener(
        'orientationchange',
        measureLayout,
      )

      window.visualViewport?.removeEventListener(
        'resize',
        measureLayout,
      )

      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
    }
  }, [sections])

  useEffect(() => {
    const initialHash = window.location.hash

    const target = document.getElementById(
      initialHash.slice(1),
    )

    if (!target) return undefined

    let mounted = true

    document.fonts.ready.then(() => {
      if (
        mounted &&
        window.location.hash === initialHash
      ) {
        target.scrollIntoView({
          behavior: 'instant',
        })
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <div
      className="app"
      id="top"
      ref={appRef}
      style={theme}
    >
      <a
        href="#menu-controls"
        className="skip-link"
      >
        {text.skip}
      </a>

      <Header
        shop={shop}
        language={language}
        setLanguage={setLanguage}
        text={text}
        headerRef={headerRef}
      />

      <Hero
        shop={shop}
        language={language}
      />

      <MenuControls
        sections={sections}
        active={active}
        language={language}
        text={text}
        query={query}
        setQuery={setQuery}
        controlsRef={controlsRef}
      />

      <main
        className="container-shell menu-main"
        aria-label={text.menuTitle}
      >
        {sections.map(({ category, items }) => (
          <MenuSection
            key={category.id}
            category={category}
            items={items}
            language={language}
            text={text}
          />
        ))}

        {!sections.length && (
          <div
            className="empty-state"
            role="status"
          >
            <Search size={29} aria-hidden="true" />
            <h2>{text.empty}</h2>
            <p>{text.tryAgain}</p>
          </div>
        )}
      </main>

      <div
        ref={actionsAnchorRef}
        className="footer-actions-anchor"
        aria-hidden="true"
      />
      <Footer
        shop={shop}
        language={language}
        text={text}
        showTop={showTop}
        footerRef={footerRef}
        footerActionsAttached={footerActionsAttached}
      />
    </div>
  )
}
