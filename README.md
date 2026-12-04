# The Dose Coffee House

The Dose Coffee House’s static QR menu serves English, Myanmar and Simplified Chinese. It uses React, Vite, Tailwind CSS and Lucide.

## Run locally

Use Node.js 22.12 or newer in the 22 release line, or Node.js 24.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For a phone on the same Wi-Fi, start Vite with `npm run dev -- --host 0.0.0.0` and open the Network URL on the phone.

```sh
npm run check
npm audit
npm run build
npm run preview
```

The build runs the data checks and writes to `dist/`. Vite preview serves that build locally. Netlify applies the production headers from `public/_headers`, which the build copies to `dist/_headers`.

## Update café information

Edit [shop.json](src/data/shop.json). Translated fields use `en`, `my` and `zh-Hans`.

| Field | What it controls |
| --- | --- |
| `name`, `wordmark`, `nameAccent`, `brandLine`, `tagline` | Café branding and visible copy. |
| `logo`, `cover` | Logo and header photography. Paths such as `/images/cover.webp` refer to files under `public/`. The optional `cover.mobile` serves a smaller mobile photo. |
| `shortAddress`, `address`, `mapsUrl` | Location text and directions link. |
| `hours`, `hoursSummary` | Detailed schedule and the abbreviated hours in the header and phone modal. Update both when the schedule changes. |
| `phone`, `email` | Contact details. Keep `phone.display` and the dialable `phone.href` in sync. |
| `socials` | Display names and HTTPS links to the café’s actual social profiles. Use an empty array to hide the links. |
| `defaultLanguage` | Initial language before the visitor has saved a preference. |
| `theme` | CSS color values used by the site. |
| `siteUrl`, `seoDescription`, `shareImage` | Canonical public HTTPS URL, translated search/social description, and the 1200 × 630 PNG used for link previews. |

## Update the menu

Edit [menu.json](src/data/menu.json). Categories appear in array order. Items appear in file order within each category. Keep IDs stable so saved links such as `/#menu-black-coffee` still work.

- Set the item’s `price` to its minimum price in whole MMK. A selected Hot/Iced option displays that option’s own `price`. Iced is selected first when both are offered.
- Add a variant with localized `name` and numeric `price` for each temperature. The buttons use `Hot` and `Iced` as the English names. Add an optional `image` such as `/images/hotlatte.webp` for a distinct variant photo.
- Put menu and variant photos under `public/images/`. Use WebP and keep filename case exact. Set `available` to `false` to mark an item sold out. Supported tags are `signature`, `new` and `bestSeller`.
- Run `npm run check` after editing. Check the resulting cards in all three languages and switch each edited variant to verify its price and photo.

## Review before approval

- The Facebook and Instagram entries still point to platform homepages. Replace them with the café’s verified profile URLs, or remove the entries from `socials`.
- The package contains `Anallop.woff2` and `Anallop-Italic.woff2` to preserve the current design. The supplied files did not include a verified commercial webfont license for Anallop. Obtain or verify those rights before production use, or approve a properly licensed replacement. The supplied OFL notices cover their corresponding DM Sans, Instrument Sans and Noto fonts.
- Confirm the café’s contact details, schedule, maps destination and canonical URL with the owner. If the public domain changes, update `siteUrl` before building.

## Deploy after approval

1. Connect the approved repository in Netlify and use Node.js 22. The included `netlify.toml` sets the build command to `npm run build` and the publish directory to `dist`.
2. For a manual deployment, build locally and upload `dist/` including `_headers`. Keep all application assets on the same origin to comply with the site’s production CSP. External directions and social links open as ordinary links.
3. Visit the published HTTPS URL and test a category link, language switch, temperature buttons and the phone action. Verify the page’s canonical URL and that the share PNG returns HTTP 200 directly. Check a newly shared link because messaging apps can cache old previews.
4. Encode the final public HTTPS URL in the printed QR code. Check a printed sample on a phone before distributing it.
