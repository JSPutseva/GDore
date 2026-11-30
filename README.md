# Gustave Doré: An Exhibition

A one-page online exhibition about Gustave Doré (1832–1883). It has a biography, seven "rooms" of engravings from Dante to Poe, and a guide to the museums that hold his paintings today.

Built with Astro 7 and Tailwind CSS 4, set in Libre Bodoni, and deployed as a static site on Vercel.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
```

Requires Node ≥ 22.12. Astro is pinned to the 7.3 line because 7.4 needs Node ≥ 22.23.

## Where things live

| Path | What |
| --- | --- |
| `src/data/works.ts` | Rooms and plates: titles, quotations, wall texts, alt text (English) |
| `src/data/fr.ts` | French translations of all content |
| `src/i18n/ui.ts` | Interface strings in both languages |
| `src/data/timeline.ts` | Biography intro and chronology |
| `src/data/collections.ts` | Featured museums and the full index (from Wikidata, Nov 2026) |
| `src/data/sources.json` | Image slug → Wikimedia Commons file |
| `src/data/credits.json` | Generated licence and source page for each image |
| `src/assets/art/` | Processed artwork, committed so builds never hit Commons |
| `src/components/` | Hero, Nav, Biography, Works/Plate, Lightbox, Collections, Footer |

## Languages

English is at `/` and French at `/fr/`. Both pages render the same components (`src/components/Page.astro`) with a `lang` prop. The EN / FR switcher in the nav keeps the visitor's place (section or room) when they switch.

- UI strings: `src/i18n/ui.ts`
- French content: `src/data/fr.ts`, keyed to the English data. A missing French entry fails the build.
- French spacing is automatic: write a normal space before `; : ! ?` and inside `« »`, and the build turns it into a narrow no-break space.
- Quotations on the French page:
  - Bible verses use the Louis Segond (1910) translation.
  - Dante, Cervantes, Milton, Coleridge and Poe are quoted in the original language, with a free French translation underneath.

## Images

Every artwork is public domain and comes from Wikimedia Commons. To add or replace one:

1. Add `"slug": { "file": "File:….jpg", "kind": "plate" | "photo" | "painting" }` to `src/data/sources.json`.
2. Run `npm run fetch:images`. It downloads the file (max 1920px), converts plates and photos to grayscale, and regenerates `credits.json`. It warns if a licence isn't public domain.
3. Reference the slug in `works.ts` or `collections.ts`.

Commons rate-limits bulk downloads, so the script backs off and retries; a full refresh can take a while.

At build time Astro creates AVIF and JPEG sizes for every image. A small build hook in `astro.config.mjs` then removes the untouched originals that Vite would otherwise copy into `dist/`.

## Motion

The site uses staged fades throughout:
- Sections fade in line by line.
- Plates rise out of the dark, then their captions fade in.
- Works you have passed dim as you scroll on.
- The lightbox cross-fades between plates.

All of this is progressive. Content is hidden only when JavaScript is running, and everything appears at once under `prefers-reduced-motion`.

## Deploy (Vercel)

Import the repository in Vercel. It detects Astro, so you don't need any configuration or adapter. Canonical and Open Graph URLs use `VERCEL_PROJECT_PRODUCTION_URL` automatically; set `SITE_URL` to use a custom domain instead.
