import { useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { FloatingActions, Footer, Header, Hero } from './components/ShopChrome.jsx'
import { MenuControls, MenuSection } from './components/Menu.jsx'
import shop from './data/shop.json'
import menu from './data/menu.json'
import { localize, strings } from './data/ui.js'

const languageKey = 'cafe-menu-language'
const theme = Object.fromEntries(Object.entries(shop.theme).map(([key, value]) => [
  '--' + key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()),
  value,
]))

function getLanguage() {
  try {
    const stored = localStorage.getItem(languageKey)
    if (Object.hasOwn(strings, stored)) return stored
  } catch {
    // The menu remains usable when storage is blocked.
  }
  return shop.defaultLanguage
}

function normalize(text) {
  return text.normalize('NFC').toLocaleLowerCase().replace(/\s+/gu, ' ').trim()
}

function searchMenu(query) {
  const terms = normalize(query).split(' ').filter(Boolean)
  return menu.categories.flatMap((category) => {
    const items = menu.items.filter((item) => {
      if (item.category !== category.id) return false
      const corpus = normalize([
        ...Object.values(category.name), ...Object.values(item.name), ...Object.values(item.description),
      ].join(' '))
      return terms.every((term) => corpus.includes(term))
    })
    return items.length ? [{ category, items }] : []
  })
}

export default function App() {
  const [language, setLanguage] = useState(getLanguage)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(menu.categories[0]?.id)
  const [showTop, setShowTop] = useState(false)
  const appRef = useRef(null)
  const headerRef = useRef(null)
  const controlsRef = useRef(null)
  const text = strings[language]
  const sections = useMemo(() => searchMenu(query), [query])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = localize(shop.name, language) + ' · ' + strings[language].menuTitle
    try {
      localStorage.setItem(languageKey, language)
    } catch {
      // Keep the selection for this page even if it cannot be persisted.
    }
  }, [language])

  useEffect(() => {
    const header = headerRef.current
    const controls = controlsRef.current
    const app = appRef.current
    const headings = sections.map(({ category }) => document.getElementById('menu-' + category.id))
    let frame = 0
    function update() {
      const stickyHeight = header.offsetHeight + controls.offsetHeight
      let current = sections[0]?.category.id
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > stickyHeight + 45) break
        current = heading.id.slice('menu-'.length)
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = sections.at(-1)?.category.id
      }
      setActive(current)
      setShowTop(window.scrollY > 460)
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    function measureStickyControls() {
      app.style.setProperty('--header-height', header.offsetHeight + 'px')
      app.style.setProperty('--controls-height', controls.offsetHeight + 'px')
      onScroll()
    }
    const observer = new ResizeObserver(measureStickyControls)
    observer.observe(header)
    observer.observe(controls)
    measureStickyControls()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [sections])

  useEffect(() => {
    const initialHash = window.location.hash
    const target = document.getElementById(initialHash.slice(1))
    if (!target) return

    // Fragment targets render after the static HTML loads. Wait for fonts so the sticky offset is final.
    let mounted = true
    document.fonts.ready.then(() => {
      if (mounted && window.location.hash === initialHash) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => { mounted = false }
  }, [])

  return (
    <div className="app" id="top" ref={appRef} style={theme}>
      <a href="#menu-controls" className="skip-link">{text.skip}</a>
      <Header shop={shop} language={language} setLanguage={setLanguage} text={text} headerRef={headerRef} />
      <Hero shop={shop} language={language} />
      <MenuControls sections={sections} active={active} language={language} text={text}
        query={query} setQuery={setQuery} controlsRef={controlsRef} />
      <main className="container-shell menu-main" aria-label={text.menuTitle}>
        {sections.map(({ category, items }) => (
          <MenuSection key={category.id} category={category} items={items} language={language}
            text={text} />
        ))}
        {!sections.length && (
          <div className="empty-state" role="status">
            <Search size={29} aria-hidden="true" />
            <h2>{text.empty}</h2>
            <p>{text.tryAgain}</p>
          </div>
        )}
      </main>
      <Footer shop={shop} language={language} text={text} />
      <FloatingActions shop={shop} language={language} text={text} showTop={showTop} />
    </div>
  )
}
