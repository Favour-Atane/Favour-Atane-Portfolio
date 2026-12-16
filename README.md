# Favour Atane portfolio (Astro)

Built 16 Dec 2026 from the approved v9 prototype. Not deployed yet.

## Run it on your laptop
    npm install
    npm run dev
Then open http://localhost:4321

## Where things live
- `src/content/<page>.html`  the words and layout of each page (plain HTML, edit here)
- `src/pages/`               one file per web address (/, /work/payroll/, /plain-ai/day-3/ ...)
- `src/layouts/Base.astro`   header, menu, footer, page titles and sharing previews
- `src/styles/site.css`      all styling
- `public/site.js`           buttons, demos, read/watch switch, contact form
- `public/assets/`           photos, videos, logos, one-pager

## Contact form
Paste the Formspree form ID into `FORMSPREE_ID` at the top of `public/site.js`.
While it is empty the form stays hidden and visitors see the email address instead.

## Laptop note
Windows Smart App Control blocks some native build tools, so this uses Astro 5 with the
WebAssembly build of Rollup (see "overrides" in package.json). Vercel builds it normally.

## Articles update themselves
`scripts/sync-plain-ai.mjs` reads the Medium feed. Every post after Day 6 becomes the next day
(Day 7, Day 8 ...), with its Substack link when the titles match, and is saved in
`src/data/plain-ai-new.json`. It gets its own page, a row in Plain AI > Read, and a
"next day" button on the day before. The daily job runs this each morning.
Run it by hand any time: `node scripts/sync-plain-ai.mjs`.
To keep a Medium post out of the series, add its ID to `SKIP` in that script.

## Videos update themselves
`src/lib/youtube.mjs` reads the YouTube channel feed each time the site is built.
- Home page "Latest video" follows the newest upload.
- Plain AI > Watch lists every upload that isn't already an episode page, and plays it on the page.
- `.github/workflows/daily-rebuild.yml` rebuilds the live site every morning (needs the
  VERCEL_DEPLOY_HOOK secret), so a new upload shows up by the next day with no edits.
- When a new Plain AI episode gets its own page, add its video ID to `EPISODES` in that file.
TikTok and Instagram don't offer a free public feed, so those stay as links.

## Note
`make_astro.py` (in the prototype folder) was only for the first conversion. Don't re-run it:
it would overwrite edits made here.
