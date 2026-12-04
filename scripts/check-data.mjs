import { readFileSync, statSync } from 'node:fs'
import { languageOptions } from '../src/data/ui.js'

const load = (file) => JSON.parse(readFileSync(new URL('../src/data/' + file, import.meta.url), 'utf8'))
const shop = load('shop.json')
const menu = load('menu.json')
const errors = []
const languages = languageOptions.map(({ id }) => id)
const allowedTags = ['signature', 'bestSeller', 'new']

function expect(condition, message) {
  if (!condition) errors.push(message)
}

function translated(value, label, allowEmpty = false) {
  expect(languages.every((language) => typeof value?.[language] === 'string'
    && (allowEmpty || value[language].trim())), label + ' needs strings for ' + languages.join(', ') + '.')
}

function asset(path, label, webp = false) {
  if (!/^\/images\/[\w.-]+(?:\/[\w.-]+)*$/i.test(path ?? '') || path.split('/').includes('..')) {
    errors.push(label + ' needs a local /images/ path.')
    return
  }
  try {
    const url = new URL('../public' + path, import.meta.url)
    expect(statSync(url).isFile(), label + ' must refer to a file.')
    if (webp) {
      const bytes = readFileSync(url)
      expect(path.endsWith('.webp') && bytes.toString('ascii', 8, 12) === 'WEBP',
        label + ' must be a WebP image.')
    }
  } catch {
    errors.push(label + ' is missing from public: ' + path)
  }
}

function ids(records, label) {
  const values = new Set()
  for (const { id } of records) {
    expect(typeof id === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id), label + ' has an invalid ID: ' + id)
    expect(!values.has(id), label + ' has a duplicate ID: ' + id)
    values.add(id)
  }
  return values
}

function price(value, label) {
  expect(Number.isSafeInteger(value) && value >= 0, label + ' needs a whole, nonnegative MMK price.')
}

for (const key of ['name', 'wordmark', 'nameAccent', 'brandLine', 'tagline', 'shortAddress', 'address', 'hoursSummary']) {
  translated(shop[key], 'shop.' + key, key === 'nameAccent')
}
asset(shop.logo, 'shop.logo')
asset(shop.cover?.src, 'shop.cover.src', true)
if (shop.cover?.mobile) asset(shop.cover.mobile, 'shop.cover.mobile', true)
translated(shop.cover?.alt, 'shop.cover.alt', true)
expect(languages.includes(shop.defaultLanguage), 'shop.defaultLanguage must be one of ' + languages.join(', ') + '.')
for (const key of ['background', 'surface', 'ink', 'muted', 'accent', 'accentSoft', 'outline', 'heroAccent', 'heroShade', 'footer', 'footerInk']) {
  expect(/^#[0-9a-f]{6}$/i.test(shop.theme?.[key] ?? ''), 'shop.theme.' + key + ' needs a six-digit hex color.')
}
expect(Array.isArray(shop.hours) && shop.hours.length > 0, 'shop.hours needs at least one entry.')
for (const [index, entry] of (Array.isArray(shop.hours) ? shop.hours : []).entries()) {
  translated(entry.days, 'shop.hours[' + index + '].days')
  translated(entry.time, 'shop.hours[' + index + '].time')
}
if (shop.phone) {
  expect(typeof shop.phone.display === 'string' && /^tel:\+?[0-9]+$/.test(shop.phone.href),
    'shop.phone needs a display string and tel: URL.')
}
if (shop.email) expect(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shop.email), 'shop.email needs a valid address.')
if (shop.mapsUrl) expect(/^https:\/\//i.test(shop.mapsUrl), 'shop.mapsUrl needs an HTTPS URL.')
expect(Array.isArray(shop.socials), 'shop.socials needs an array.')
for (const link of Array.isArray(shop.socials) ? shop.socials : []) {
  expect(link.platform?.trim() && /^https:\/\//i.test(link.url), 'Each social link needs a platform and an HTTPS URL.')
}

const categories = Array.isArray(menu.categories) ? menu.categories : []
const items = Array.isArray(menu.items) ? menu.items : []
expect(categories.length > 0, 'menu.categories needs at least one category.')
expect(items.length > 0, 'menu.items needs at least one item.')
const categoryIds = ids(categories, 'menu.categories')
ids(items, 'menu.items')
for (const category of categories) {
  translated(category.name, category.id + ' name')
  if (category.description) translated(category.description, category.id + ' description')
}
for (const item of items) {
  const label = 'Item ' + item.id
  expect(categoryIds.has(item.category), label + ' references an unknown category.')
  translated(item.name, label + ' name')
  translated(item.description, label + ' description')
  price(item.price, label)
  asset(item.image, label + ' image', true)
  expect(typeof item.available === 'boolean', label + ' needs boolean availability.')
  expect(Array.isArray(item.tags) && new Set(item.tags).size === item.tags.length
    && item.tags.every((tag) => allowedTags.includes(tag)), label + ' has invalid or duplicate tags.')
  if (item.variants !== undefined) {
    expect(Array.isArray(item.variants), label + ' variants must be an array.')
    if (Array.isArray(item.variants) && item.variants.length) {
      expect(item.price === Math.min(...item.variants.map((variant) => variant.price)),
        label + ' base price must be its lowest variant price.')
      for (const [index, variant] of item.variants.entries()) {
        translated(variant.name, label + ' variant ' + (index + 1))
        price(variant.price, label + ' variant ' + (index + 1))
      }
    }
  }
}

if (errors.length) {
  console.error(errors.map((error) => '- ' + error).join('\n'))
  process.exitCode = 1
} else {
  console.log('Validated ' + items.length + ' menu items, ' + categories.length + ' categories, and café assets.')
}
