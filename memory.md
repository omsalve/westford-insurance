# Westford website: project memory

## Knowledge base
- Brand: logo = blue crescent (#004394) + orange 5-blade wing (#F07C00) + WESTFORD wordmark. HD vector redraw in `components/logo.tsx` (inline, `tone="reversed"|"brand"`, `mark`) and `public/images/logo.svg`, `logo-reversed.svg`, `logo-mark*.svg`; favicon `app/icon.svg`. Original raster: `public/images/logo.png`.
- Fonts: headings Instrument Serif; UI/body Roboto at `font-stretch: 95%` (closest open match to the logo wordmark, which looks like Arial Narrow).
- Stack: Next.js 16.5 (App Router, Turbopack), React 19, Framer Motion, Lenis, plain CSS in `app/globals.css`.
- All copy and image paths: `lib/content.ts`. Design tokens: ink/ivory/brass.
- Next 16: `next/image` uses `preload` (not `priority`). Docs at `node_modules/next/dist/docs/`.
- Shared components: `components/motion.tsx` (`Photo`, `SectionHead`, `Reveal`, `SplitWords`, `ScrubText`), `components/home.tsx` (`ImageBand`, home sections), `components/blocks.tsx` (`Accordion` with optional sticky images, `Team`, forms).
- Layout classes: `.split`, `.origin`, `.story-intro`, `.svc`, `.acc-split`, `.grid-3`, `.grid-4`, `.cell` (equal-height card wrapper), `.head` (section header). All collapse to one column at 1024px.
- Images: `public/images/*.jpg`, Unsplash placeholders, sources in `public/images/CREDITS.md`. Swap with same filenames.
- Team portraits stay monograms on purpose: no stock faces for real named people.

## Open items (from README)
- IRDAI licence validity date, team role confirmations + headshots, full partner list/logos, CRM wiring for forms, privacy text, offices map.

## Work log
- 2026-12-13: Added 27 placeholder photos across all pages; premium layout/alignment pass. See Build log below.

- 2026-12-13: Logo HD redraw + font switch to Roboto. See Build log.
- 2026-12-13: Fixed intro splash never hiding in dev. See Build log.

- 2026-12-13: Removed "bullock carts to space crafts" claims (slogan only on old site, no such products). See Build log.

## Rules
- Only true content: every claim must trace to westford.co.in or client confirmation. "Bullock carts to space crafts" is a slogan with no product behind it; do not reuse it.

## Build log
### 2026-12-13: Truth pass, spacecraft removed
- Old site lists no spacecraft/aviation product; phrase was scope slogan only. Removed from `lib/content.ts` oneLiner + spectrum, `components/home.tsx` heading, `app/layout.tsx` meta description.
- Spectrum now: Two-wheelers, Cars, Family health, Shops & offices, Fleets, Factories, Construction projects (all backed by old-site products). Heading: "From two-wheelers to construction projects."
- Deleted `spec-spacecraft.jpg`, `spec-bullock-cart.jpg` + CREDITS rows.
- Still unverified: "25 insurance partners" (old site shows 28 logos, some are client logos), "6 offices" (5 cities + registered office).
- Verified: tsc clean, next build passes.


### 2026-12-13: Visual content + alignment pass
- Images: hero (right-side photo panel with gradient), origin (Ahmedabad portrait), spectrum cards (8 full-bleed photos), insurance-type cards, claim scenes, home + about parallax quote bands, about focus accordion (sticky crossfading photo), services (sticky photo per service), contact (office photo).
- New: `Photo` (clip reveal + parallax), `SectionHead`, `ImageBand`, `ClaimBand`.
- Fixes: spectrum track travel now measured (last card lands on margin); product grid borders (were broken by Reveal wrappers); inline grids on about/services/contact/quote now responsive; stat padding; equal-height cards; cert title vs seal overlap; logo subtitle hidden on mobile; footer header class.
- Verified: `tsc` clean, `next build` passes, headless screenshots at 1440px and 390px.

### 2026-12-13: Logo redraw + font match
- Identified wordmark face by rendering 30+ fonts against the logo letters: Arial Narrow 0.759, Roboto (wdth 95, wght 400) 0.761 overlap score. Used Roboto (Apache licence).
- Wordmark: Roboto glyph outlines (overlaps removed), each letter centred on the original letter position, cap height matched.
- Mark: ring fitted as a tapered elliptical stroke; wing = one silhouette with 4 tapered gap wedges (even-odd), tips from pixel fit.
- Site: header logo + divider subtitle, intro curtain animates ring/wing/wordmark, footer outline wordmark, mobile menu logo, favicon. On dark backgrounds ring + wordmark are ivory (navy is unreadable on ink); wing keeps brand orange.
- Verified: tsc + next build pass; screenshots desktop/mobile.
- Gotcha: TaskStop on `npx next start` leaves the node child listening; stop it by port PID.

### 2026-12-13 — Intro splash stuck fix
- Bug: `Intro` (components/chrome.tsx) set `sessionStorage['wf-intro']` before the hide timer. Under React Strict Mode (dev) the effect runs twice: cleanup cleared the timer, re-run saw the flag and returned → curtain never hid. Prod builds were unaffected, so earlier `next start` QA missed it.
- Fix: read flag only; set it inside the timeout when the curtain hides.
- Verified on dev server (:3000): curtain present at 0.5s, gone by 5s, skipped on reload. tsc passes.
- Lesson: test client effects under `next dev` (Strict Mode), not only `next start`.
