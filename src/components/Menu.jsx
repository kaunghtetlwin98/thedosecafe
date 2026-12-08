import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bean,
  Coffee,
  Croissant,
  CupSoda,
  Leaf,
  Milk,
  Search,
  Sparkles,
  Utensils,
  Wheat,
  Wine,
  X,
} from 'lucide-react'
import { formatPrice, localize } from '../data/ui.js'

const categoryIcons = {
  sparkles: Sparkles,
  milk: Milk,
  bean: Bean,
  leaf: Leaf,
  'cup-soda': CupSoda,
  signature: Sparkles,
  coffee: Coffee,
  'non-coffee': CupSoda,
  tea: Leaf,
  smoothies: Wine,
  bakery: Croissant,
  snacks: Wheat,
  'main-course': Utensils,
}

function CategoryIcon({ category, size }) {
  const key = category.icon ?? category.id
  const Icon = Object.hasOwn(categoryIcons, key)
    ? categoryIcons[key]
    : Coffee

  return <Icon size={size} aria-hidden="true" />
}

export function MenuControls({
  sections,
  active,
  language,
  text,
  query,
  setQuery,
  controlsRef,
}) {
  const search = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    const scroller = nav.current
    if (!scroller) return

    const link = scroller.querySelector('[aria-current="location"]')
    if (!link) return

    const bounds = scroller.getBoundingClientRect()
    const item = link.getBoundingClientRect()

    if (item.left < bounds.left || item.right > bounds.right) {
      scroller.scrollTo({
        left:
          scroller.scrollLeft +
          item.left +
          item.width / 2 -
          (bounds.left + bounds.width / 2),
        behavior: 'smooth',
      })
    }
  }, [active, language])

  return (
    <div
      className="menu-controls"
      ref={controlsRef}
      id="menu-controls"
      tabIndex={-1}
    >
      <div className="container-shell controls-layout">
        <nav
          ref={nav}
          aria-label={text.menu}
          className="category-nav flex items-center"
        >
          {sections.map(({ category }) => (
            <a
              key={category.id}
              href={'#menu-' + category.id}
              aria-current={
                active === category.id ? 'location' : undefined
              }
            >
              <CategoryIcon category={category} size={15} />
              {localize(category.name, language)}
            </a>
          ))}
        </nav>

        <div className="menu-search flex items-center" role="search">
          <Search size={18} aria-hidden="true" />

          <input
            type="search"
            ref={search}
            value={query}
            aria-label={text.search}
            placeholder={text.searchPlaceholder}
            onChange={(event) => setQuery(event.target.value)}
          />

          {query && (
            <button
              type="button"
              aria-label={text.clear}
              onClick={() => {
                setQuery('')
                search.current?.focus()
              }}
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function useScrollReveal() {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return undefined

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          entry.target.classList.remove('is-visible')
        }
      },
      {
        threshold: 0.16,
        rootMargin: '-16px 0px -16px 0px',
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return elementRef
}

function ItemImage({ image, eager = false }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [image])

  return (
    <div className="item-image">
      {failed || !image ? (
        <Coffee size={34} aria-hidden="true" />
      ) : (
        <img
          src={image}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width="640"
          height="400"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function VariantImageSlider({ item, images, activeImage }) {
  const activeIndex = Math.max(0, images.indexOf(activeImage))

  useEffect(() => {
    const preloadedImages = images.map((source) => {
      const image = new Image()
      image.decoding = 'async'
      image.src = source
      return image
    })

    return () => {
      preloadedImages.forEach((image) => {
        image.onload = null
        image.onerror = null
      })
    }
  }, [images])

  return (
    <div
      className="variant-slider"
      style={{ '--active-slide': activeIndex }}
    >
      <div className="variant-slider-track">
        {images.map((image, index) => (
          <ItemImage
            key={`${item.id}-${image}-${index}`}
            image={image}
            eager={index < 2}
          />
        ))}
      </div>
    </div>
  )
}

function ItemTags({ item, text }) {
  const tags = [
    ...(item.available ? [] : ['soldOut']),
    ...(item.tags ?? []),
  ]

  if (!tags.length) return null

  return (
    <ul className="item-tags flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className={'tag tag-' + tag}>
          {text[tag]}
        </li>
      ))}
    </ul>
  )
}

function Price({ amount, language, text }) {
  return (
    <span className="price">
      {formatPrice(amount, language)} <span>{text.currency}</span>
    </span>
  )
}

function MenuCard({ item, language, text, animationDelay }) {
  const cardRef = useScrollReveal()

  const temperatures = useMemo(
    () =>
      item.variants?.filter(({ name }) =>
        ['Hot', 'Iced'].includes(name.en),
      ) ?? [],
    [item.variants],
  )

  const defaultTemperature =
    temperatures.find(({ name }) => name.en === 'Hot')?.name.en ??
    temperatures[0]?.name.en ??
    'Hot'

  const [temperature, setTemperature] = useState(defaultTemperature)

  const chosen =
    temperatures.find(({ name }) => name.en === temperature) ??
    temperatures[0]

  const activeImage = chosen?.image ?? item.image

  const sliderImages = useMemo(() => {
    const sources =
      temperatures.length > 1
        ? temperatures.map(
            (variant) => variant.image ?? item.image,
          )
        : [activeImage]

    return [...new Set(sources.filter(Boolean))]
  }, [activeImage, item.image, temperatures])

  const name = localize(item.name, language)

  const variablePrice =
    !chosen &&
    item.variants?.some(
      (variant) => variant.price !== item.price,
    )

  return (
    <article
      ref={cardRef}
      className={
        'menu-card menu-card-reveal ' +
        (item.available ? '' : 'sold-out')
      }
      style={{ '--reveal-delay': `${animationDelay}ms` }}
    >
      <div className="card-images">
        <VariantImageSlider
          item={item}
          images={sliderImages}
          activeImage={activeImage}
        />

        <ItemTags item={item} text={text} />
      </div>

      <div className="card-content">
        {temperatures.length > 0 && (
          <div
            className="temperature-options"
            role="group"
            aria-label={name}
          >
            {temperatures.map((variant) => {
              const option = variant.name.en

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={chosen?.name.en === option}
                  onClick={() => setTemperature(option)}
                >
                  {localize(variant.name, language)}
                </button>
              )
            })}
          </div>
        )}

        <h3>{name}</h3>
        <p>{localize(item.description, language)}</p>

        <div
          className="card-bottom"
          aria-live={
            temperatures.length > 1 ? 'polite' : undefined
          }
        >
          {variablePrice && (
            <span className="from-price">{text.from} </span>
          )}

          <Price
            amount={chosen?.price ?? item.price}
            language={language}
            text={text}
          />
        </div>
      </div>
    </article>
  )
}

export function MenuSection({
  category,
  items,
  language,
  text,
}) {
  const headingId = 'heading-' + category.id

  return (
    <section
      className="menu-section"
      id={'menu-' + category.id}
      aria-labelledby={headingId}
    >
      <div className="section-heading flex items-center">
        <div className="section-icon">
          <CategoryIcon category={category} size={23} />
        </div>

        <div>
          <h2 id={headingId}>
            {localize(category.name, language)}
          </h2>

          {category.description && (
            <p>{localize(category.description, language)}</p>
          )}
        </div>
      </div>

      <div className="item-grid grid">
        {items.map((item, index) => (
          <MenuCard
            key={item.id}
            item={item}
            language={language}
            text={text}
            animationDelay={(index % 3) * 85}
          />
        ))}
      </div>
    </section>
  )
}