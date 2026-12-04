import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { localize, strings } from './src/data/ui.js'

const shopFile = new URL('./src/data/shop.json', import.meta.url)
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

function cafeMetadata(isProduction) {
  return {
    name: 'cafe-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const shop = JSON.parse(readFileSync(shopFile, 'utf8'))
        const language = shop.defaultLanguage
        const siteUrl = new URL(shop.siteUrl).href
        const name = localize(shop.name, language)
        const fields = {
          URL: siteUrl,
          SHAREIMAGE: new URL(shop.shareImage, siteUrl).href,
          ROBOTS: isProduction ? 'index, follow' : 'noindex, nofollow',
          LANGUAGE: language,
          DESCRIPTION: localize(shop.seoDescription, language),
          NAME: name,
          COLOR: shop.theme.background,
          LOGO: shop.logo,
          TITLE: name + ' · ' + strings[language].menuTitle,
        }
        return html.replace(/__SHOP_([A-Z]+)__/g, (_, field) =>
          fields[field].replace(/[&<>"]/g, (character) => htmlEntities[character]))
      },
    },
  }
}

export default defineConfig(({ command }) => ({
  plugins: [
    cafeMetadata(command === 'build' && (!process.env.CONTEXT || process.env.CONTEXT === 'production')),
    react(),
    tailwindcss(),
  ],
}))
