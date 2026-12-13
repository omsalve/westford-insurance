# Westford — website redesign (Next.js)

Premium animated rebuild of westford.co.in. All copy is pulled from the current site and lives in `lib/content.ts`.

## Run
```
npm install
npm run dev     # http://localhost:3000
```

## Stack
Next.js (App Router) · TypeScript · Framer Motion · Lenis smooth scroll · plain CSS (`app/globals.css`).
Fonts: Instrument Serif (headings) + Roboto at 95% width (UI/body, matches the logo wordmark). Logo: `components/logo.tsx` + `public/images/logo*.svg`.

## Pages
`/` home · `/about` · `/services` · `/contact` · `/irda-license` · `/quote` · `/privacy`

## Media
Placeholder photography (Unsplash licence) lives in `public/images/`, sources in `public/images/CREDITS.md`.
Replace files with client imagery using the same filenames. Image paths are set in `lib/content.ts` and the page files.
Team cards use monogram portraits until real headshots arrive (stock faces would misrepresent real people).

## TODO before launch (also marked `TODO` in code)
- IRDAI licence: old site says valid till 16/07/2026, which has passed. Get the renewed date, then set `licenseValidity`.
- Team: confirm titles for Mehul Thaker, Neetu Jain, Dr. Ishita Gupta, Marshita Srivastava. Get headshots.
- Partners: the old site shows 25 insurer logos; only 8 are identifiable by name. Get the full list and logos.
- Forms (callback + quote) are UI only: wire them to the client's lead system/CRM.
- Privacy policy text.
- Google My Maps "Westford Offices" embed on /contact.
