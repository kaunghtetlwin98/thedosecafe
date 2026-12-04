# the dose COFFEE HOUSE

A reusable static QR menu for cafés and coffee shops, built with React, Vite, Tailwind CSS, and Lucide. The sample café, its contact details, and its menu illustrate what customers see after scanning a QR code. Replace the sample details before publishing.

## Run locally

Install Node.js 22.12 or later in the Node 22 line, or use Node.js 24. Run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`. Save changes to either JSON file to see them in the development app.

```sh
npm run check    # Validate menu and shop data
npm run build    # Validate data and write the production site to dist/
npm run preview  # Serve the most recent production build locally
```

## Customize the café

Make café changes in [`src/data/shop.json`](src/data/shop.json). Make menu changes in [`src/data/menu.json`](src/data/menu.json). The React components read both files at build time.

Localized values use an object with `en` for English, `my` for Myanmar, and `zh-Hans` for Simplified Chinese.

| Shop field | How to fill it |
| --- | --- |
| `name`, `wordmark`, `nameAccent`, `brandLine`, `tagline` | Provide the localized full café name, short wordmark, accent text, small brand label, and introduction. |
| `logo`, `cover` | Place the logo and photos under `public/`. A file at `public/images/cover.webp` has the path `/images/cover.webp`. Set `cover.src` to the wide photo and optionally set `cover.mobile` to a crop for phones. If the cover conveys information, describe it in each language in `cover.alt`. Use empty strings for a decorative cover. |
| `shortAddress`, `address`, `mapsUrl` | Enter the neighborhood or city, the full localized address, and an HTTPS directions link. |
| `hoursSummary`, `hours` | Keep the short hours summary in sync with the detailed schedule. Each schedule entry has localized `days` and `time`. |
| `phone`, `email`, `socials` | Supply the visible number in `phone.display` and the dialable, country-coded URI in `phone.href`, such as `tel:+959123456789`. The floating phone button uses this number and is shown only when `phone` is provided. Each social entry has a `platform` and its full HTTPS `url`. |
| `theme`, `defaultLanguage` | Edit the CSS color values and set the initial language to `en`, `my`, or `zh-Hans`. Check that text, buttons, and status labels stay legible with the new palette. |

## Update the menu

The `categories` array defines category names and their navigation order. Give every category a unique, stable `id` and a localized `name`. Add an optional localized `description` under the heading. In `items`, refer to that category using its ID. Items display in file order within each category.

| Item field | How to fill it |
| --- | --- |
| `id` | Unique, stable ID such as `vanilla-latte`. |
| `category` | ID of an entry in `categories`. |
| `name` and `description` | Provide `en`, `my`, and `zh-Hans` text. |
| `price` | Base price as a number in MMK. Enter `6500` for `6,500 MMK`. If the item has variants, use the lowest variant price here. |
| `image` | Public path to the item's WebP photo, such as `/images/vanilla-latte.webp`. |
| `tags` | Use `bestSeller`, `signature`, or `new`, or an empty array. |
| `available` | Set to `false` to show Sold Out, then set back to `true` when the item returns. |
| `variants` | Optional list of choices, each with a localized `name` and its full numeric `price` in MMK. |

For a drink with multiple temperatures and sizes, add a variant for each combination you serve.

```json
{
  "id": "vanilla-latte",
  "category": "coffee",
  "name": { "en": "Vanilla Latte", "my": "ဗနီလာလာတေး", "zh-Hans": "香草拿铁" },
  "description": {
    "en": "Espresso with milk and vanilla syrup.",
    "my": "အက်စ်ပရက်ဆို၊ နို့နှင့် ဗနီလာအချိုရည်။",
    "zh-Hans": "意式浓缩咖啡加入牛奶和香草糖浆。"
  },
  "price": 6500,
  "image": "/images/vanilla-latte.webp",
  "tags": ["new"],
  "available": true,
  "variants": [
    { "name": { "en": "Hot · Regular", "my": "ပူ · ပုံမှန်", "zh-Hans": "热饮 · 标准杯" }, "price": 6500 },
    { "name": { "en": "Iced · Large", "my": "အေး · အကြီး", "zh-Hans": "冰饮 · 大杯" }, "price": 7500 }
  ]
}
```

Export photos as WebP and keep them local. A square crop around 640 pixels wide works well for menu cards. Aim for 50 KB per item photo and 220 KB or less for the wide cover, using a smaller mobile cover where available. Preview the crops on mobile before publishing.

Run `npm run check` after data edits. Verify all three languages, search, availability, and any new price variants in the local preview. Commit the updated JSON and every new image together.

## Deploy to Netlify

1. Push the project to a Git repository that Netlify can access. Keep `package-lock.json` and `netlify.toml` in the repository.
2. In Netlify, add a project and import the repository. If the template lives inside a larger repository, set the base directory to this project folder.
3. Deploy with `npm run build` and publish `dist`. The included `netlify.toml` sets both values and selects Node.js 22.
4. Open the generated `*.netlify.app` URL on a phone and check the café information, menu, and links. For future updates, push the updated data and assets to the production branch to trigger another build.

For a one-time upload, run `npm ci` and `npm run build`, then upload the contents of `dist/` through Netlify's manual deploy. Upload a freshly built `dist/` after each change. Repository-based deployments also apply the build and caching settings in `netlify.toml`.

### Custom domain and HTTPS

In your deployed Netlify project, open **Domain management**, add a domain you own, and set your preferred hostname as the primary domain. Use the DNS records Netlify displays under **Pending DNS verification**, or follow the setup for Netlify DNS. Verify the hostname resolves and the HTTPS certificate is active before printing the URL. Netlify automatically provisions HTTPS for verified domains. [Custom domains](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/) · [External DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) · [HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)

### Print the QR code

Encode the final `https://` menu URL in a static QR code and add the readable URL below it. Test a printed sample with both Android and iPhone cameras. Keep the URL stable when prices or items change so the existing printed codes keep working.

## Sample assets

The included drink and food photos are generated sample images. Replace them with photos of the items served at your café. DM Sans, Playfair Display, and Noto Sans Myanmar are self-hosted. Simplified Chinese uses installed fonts where available and includes a local Noto Sans CJK SC subset for the sample menu. New characters can use the device's Chinese fonts. The font licenses are included in `public/fonts/`.
