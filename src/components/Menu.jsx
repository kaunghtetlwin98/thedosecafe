import { useEffect, useRef, useState } from 'react'
import { Coffee, Croissant, CupSoda, Leaf, Plus, Search, Sparkles, Utensils, Wheat, Wine, X } from 'lucide-react'
import { formatPrice, localize } from '../data/ui.js'

const categoryIcons = {
  signature: Sparkles,
  coffee: Coffee,
  'non-coffee': CupSoda,
  tea: Leaf,
  smoothies: Wine,
  bakery: Croissant,
  snacks: Wheat,
  'main-course': Utensils,
}

export function MenuControls({ sections, active, language, text, query, setQuery, controlsRef }) {
  const search = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    const scroller = nav.current
    const link = scroller.querySelector('[aria-current="location"]')
    if (!link) return
    const bounds = scroller.getBoundingClientRect()
    const item = link.getBoundingClientRect()
    if (item.left < bounds.left || item.right > bounds.right) {
      scroller.scrollLeft += (item.left + item.width / 2) - (bounds.left + bounds.width / 2)
    }
  }, [active, language])

  return (
    <div className="menu-controls" ref={controlsRef} id="menu-controls" tabIndex={-1}>
      <div className="container-shell controls-layout">
        <nav ref={nav} aria-label={text.menu} className="category-nav flex items-center">
          {sections.map(({ category }) => (
            <a key={category.id} href={'#menu-' + category.id}
              aria-current={active === category.id ? 'location' : undefined}>
              {category.id === 'signature' && <Sparkles size={15} aria-hidden="true" />}
              {localize(category.name, language)}
            </a>
          ))}
        </nav>
        <div className="menu-search flex items-center" role="search">
          <Search size={18} aria-hidden="true" />
          <input type="search" ref={search} value={query} aria-label={text.search}
            placeholder={text.searchPlaceholder} onChange={(event) => setQuery(event.target.value)} />
          {query && (
            <button type="button" aria-label={text.clear} onClick={() => {
              setQuery('')
              search.current.focus()
            }}>
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function ItemImage({ item, eager = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="item-image">
      {failed ? (
        <Coffee size={34} aria-hidden="true" />
      ) : (
        <img src={item.image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async"
          width="640" height="400" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

function ItemTags({ item, text }) {
  const tags = [...(item.available ? [] : ['soldOut']), ...item.tags]
  if (!tags.length) return null
  return (
    <ul className="item-tags flex flex-wrap gap-1.5">
      {tags.map((tag) => <li key={tag} className={'tag tag-' + tag}>{text[tag]}</li>)}
    </ul>
  )
}

function Price({ amount, language, text }) {
  return <span className="price">{formatPrice(amount, language)} <span>{text.currency}</span></span>
}

function MenuCard({ item, language, text, onSelect }) {
  const name = localize(item.name, language)
  const variablePrice = item.variants?.some((variant) => variant.price !== item.price)
  return (
    <article className={'menu-card ' + (item.available ? '' : 'sold-out')}>
      <ItemImage item={item} />
      <div className="card-content">
        <ItemTags item={item} text={text} />
        <h3>{name}</h3>
        <p>{localize(item.description, language)}</p>
        <div className="card-bottom flex items-center justify-between gap-2">
          <div>
            {variablePrice && <span className="from-price">{text.from} </span>}
            <Price amount={item.price} language={language} text={text} />
          </div>
          <button type="button" className="item-open" onClick={() => onSelect(item)}
            aria-haspopup="dialog" aria-label={text.details + ' ' + name}>
            <Plus size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

export function MenuSection({ category, items, language, text, onSelect }) {
  const Icon = categoryIcons[category.id] ?? Coffee
  const headingId = 'heading-' + category.id
  return (
    <section className="menu-section" id={'menu-' + category.id} aria-labelledby={headingId}>
      <div className="section-heading flex items-center">
        <div className="section-icon"><Icon size={23} aria-hidden="true" /></div>
        <div>
          <h2 id={headingId}>{localize(category.name, language)}</h2>
          {category.description && <p>{localize(category.description, language)}</p>}
        </div>
      </div>
      <div className="item-grid grid">
        {items.map((item) => <MenuCard key={item.id} item={item} language={language} text={text} onSelect={onSelect} />)}
      </div>
    </section>
  )
}

export function ItemDialog({ item, language, text, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
  }, [])

  return (
    <dialog className="item-dialog" aria-labelledby="detail-title" ref={dialog} onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
      <div className="dialog-content">
        <ItemImage item={item} eager />
        <button type="button" className="dialog-close" autoFocus aria-label={text.close}
          onClick={() => dialog.current.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        <div className="detail-content">
          <ItemTags item={item} text={text} />
          <h2 id="detail-title">{localize(item.name, language)}</h2>
          <p>{localize(item.description, language)}</p>
          {item.variants?.length ? (
            <div className="detail-options">
              <h3>{text.options}</h3>
              <dl>
                {item.variants.map(({ name, price }, index) => (
                  <div key={index} className="flex items-center justify-between gap-3">
                    <dt>{localize(name, language)}</dt>
                    <dd><Price amount={price} language={language} text={text} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <div className="detail-options"><Price amount={item.price} language={language} text={text} /></div>
          )}
        </div>
      </div>
    </dialog>
  )
}
