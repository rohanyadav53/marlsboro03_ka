# MARLSBORO Group — Website (multi-page)

Marketing site for MARLSBORO Group (BOPP woven bags, PP woven sacks, flexible
packaging by Velcon Flexible). Multi-page, bilingual-plus (7 languages).

## Stack
- **Vite + React 19 + TypeScript**, **React Router v7** (one URL per page).
- **Tailwind CSS v4** — all design tokens live in `src/index.css` `@theme`
  (no config file). Never hardcode hex in components; use the token utilities.
- **Framer Motion** — reveals, mega-menu, page accents (respect `prefers-reduced-motion`).
- **lucide-react** — icons.
- **Custom i18n** — `src/i18n/` React Context, NO i18n library, NO translation API.

## i18n (in-house, 7 languages)
- `src/i18n/locales/en.ts` is the **source of truth** (`Dict = typeof en`).
- `hi/fr/es/de/it/zh.ts` are `DeepPartial<Dict>` — translate any subset; missing
  keys fall back to English via `deepMerge` (`src/i18n/merge.ts`).
- Language switches client-side and persists to `localStorage`; `<html lang>` syncs.
- Fonts: Sora (display) + IBM Plex Sans/Mono, with **Noto Sans Devanagari** (hi)
  and **Noto Sans SC** (zh) fallbacks in the stack so every script renders.
- **Do-not-translate** (literal everywhere): `MARLSBORO Group`, `Velcon Flexible`,
  `BOPP`, `PP`, `HDPE`, `PLWPP`, `FIBC`, `ISO 9001/14001/45001`, `BRCGS`,
  phone, email, address, LinkedIn URL. Product-line names are kept literal too.

## Structure
- `src/routes.tsx` — full route table; `src/components/Layout.tsx` wraps every page
  (Header + Footer + lead popup + scroll-to-top).
- `src/pages/**` — one component per route. `src/components/blocks.tsx` holds the
  reusable sections (StatsBand, ProcessSteps, ProductCards, IndustryCards,
  ValuesList, CertGrid, CtaBand) so pages compose, not duplicate.
- `src/i18n/navigation.ts` — paths, mega-menu structure, product/industry maps
  (icons + slugs). Labels come from the dictionary via `(t) => …` accessors.

## Non-negotiable client rules
1. **Logo artwork is final.** `src/assets/logo-mark.svg` is the official mark —
   never recolour or redraw it. Wordmark = "Marlsboro" (blue) / "Group" (red), Sora.
2. **No named client logos/details** anywhere (no UltraTech/Adani/etc.). Trust is
   shown via stats, certifications, industries.
3. **Imagery: packaging-industry only.** Use `<ImagePlaceholder>` until real plant/
   product photos arrive (see README "Photo slots").
4. **Stats are brochure-verified** — Established 2016, 45M bags/annum, 55 looms,
   30M sacks/year. Do not reintroduce "25+ years" or "30+ export markets".
5. Hero intro paragraph wording is fixed (see `hero.intro` in `en.ts`).

## Commands
- `npm run dev` · `npm run build` (tsc + vite) · `npm run preview`

## Known follow-ups (see README)
SSG pre-render, favicon PNG fallbacks + webmanifest, real photos, real Google-Map
embed, certification confirmation, wiring the enquiry form to a real endpoint.
