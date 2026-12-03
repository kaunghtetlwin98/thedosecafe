import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { localize, strings } from './src/data/ui.js'

const shopFile = new URL('./src/data/shop.json', import.meta.url)
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

function cafeMetadata() {
  return {
    name: 'cafe-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const shop = JSON.parse(readFileSync(shopFile, 'utf8'))
        const language = shop.defaultLanguage
        const fields = {
          LANGUAGE: language,
          DESCRIPTION: localize(shop.tagline, language),
          COLOR: shop.theme.background,
          LOGO: shop.logo,
          TITLE: localize(shop.name, language) + ' · ' + strings[language].menuTitle,
        }
        return html.replace(/__SHOP_([A-Z]+)__/g, (_, field) =>
          fields[field].replace(/[&<>"]/g, (character) => htmlEntities[character]))
      },
    },
  }
}

export default defineConfig({
  plugins: [cafeMetadata(), react(), tailwindcss()],
})
