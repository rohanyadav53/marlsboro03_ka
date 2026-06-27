# MARLSBORO Group — Website

A multi-page, multilingual marketing site for MARLSBORO Group — manufacturer of
BOPP woven bags, PP woven sacks, and flexible packaging (Velcon Flexible).

## Quick start
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview
```

## What's here
- **25 routes**, one per nav/footer link (see `src/routes.tsx`).
- **Mega-menu header** (hover + keyboard) with a mobile drawer.
- **7 languages** (EN, HI, FR, ES, DE, IT, ZH) — in-house JSON-style dictionaries,
  no translation API. Untranslated strings fall back to English.
- **Lead-capture popup** (Request a Quote) + a contact-page enquiry form.
- Brochure-verified stats; official logo; no client logos; packaging-only imagery.

## Photo slots (drop real photos here)
Every `<ImagePlaceholder>` marks where a real **packaging-industry** photo belongs
(plant, machines, woven fabric, bags, packaging in use — nothing unrelated). To
wire a real image, replace the placeholder with an `<img loading="lazy" alt=…>`
(give `alt` a translatable key). Current slots:

| Page | Slot |
|------|------|
| Home | About teaser (factory), Sustainability teaser |
| About Us | Story photo |
| About / Vision 2025 | Vision photo |
| Products / Woven Bags | Product photo |
| Products / Flexible Packaging | Product photo |
| Products / Add-ons | Product photo |
| Industries / each `:slug` | Industry photo |

## Before launch — open items
1. **SSG pre-render** — add `vite-react-ssg` so each route ships static HTML
   (the app is structured as a plain route array to make this a small change).
2. **Favicons** — `favicon.svg` is wired; generate PNG fallbacks
   (`favicon-32/16`, `apple-touch-icon` 180×180) + `site.webmanifest` from the mark.
3. **Enquiry form endpoint** — `src/components/EnquiryForm.tsx` is client-side only
   (shows success, does not send). Wire the marked INTEGRATION POINT to a real
   endpoint (Formspree / email service / in-house handler).
4. **Google Map** — `SITE.mapEmbedUrl` in `src/i18n/site.ts` is an approximate pin;
   replace with the exact embed link.
5. **Certifications** — currently shown as "to be confirmed" placeholders; replace
   with the certificates the client actually holds (and badge art).
6. **Translations** — HI is broad; FR/ES/DE/IT/ZH cover nav + headings + hero and
   fall back to English for long body. Have a native speaker review before launch.

See [CLAUDE.md](CLAUDE.md) for architecture and the non-negotiable content rules.
