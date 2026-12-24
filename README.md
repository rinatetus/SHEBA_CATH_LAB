# Sheba Cath Lab Website

Premium, image-style website for the **Cath Lab of Sheba Medical Center, Tel
HaShomer** (Leviev Heart Center): invasive cardiology, structural heart,
electrophysiology, pediatric catheterization and pulmonary-embolism care.

Four languages (English, Russian, Hebrew, Arabic; Hebrew/Arabic fully RTL),
46 procedures in 6 areas, 22 physicians in 5 teams.

> **Status: draft.** The site carries `noindex`, a draft bar and an editorial
> review page (`#/review`) until the department approves it for launch.
> Every fact is sourced; nothing is invented. Placeholders for official
> logos, photos, badges and video are clearly marked — logos are never
> drawn or redrawn.

## Tech

- React 18 + Vite 5, plain JavaScript, react-router-dom 6 with **HashRouter**
- `base: './'` — the build is portable to any static host, including GitHub Pages
- One hand-written stylesheet: `src/styles.css`; no UI framework
- No analytics, no external API calls; Google Fonts only
  (Playfair Display + Inter, Frank Ruhl Libre + Heebo, Amiri + Cairo)

## Run locally

```bash
npm install
npm run dev      # local preview
npm run build    # static site in dist/
npm run preview  # preview the production build
```

## Publish (GitHub Pages)

A ready workflow lives at `.github/workflows/deploy.yml` (build +
deploy-pages on push to `main`). Once the GitHub repository exists:

1. Push this folder to the repository's `main` branch.
2. In the repository: **Settings → Pages → Build and deployment →
   Source: GitHub Actions**.
3. The workflow builds and publishes `dist/` automatically.

Hash routing + relative base mean no extra configuration is needed, and the
same `dist/` can be dropped on any static host.

## Before public launch

See the full checklist in `docs/SITE_BUILD_PROMPT.md` and on the site's
`#/review` page. In short:

- Replace placeholder assets with official files via `src/config.js`
  (logos, Cath Lab artwork, Newsweek badge, building photo, brand film,
  physician portraits, procedure info/video, contact mailto, social URLs).
- Verify every fact/title against sources; obtain each physician's approval.
- Native-speaker review of the Russian, Hebrew and Arabic medical text.
- Set `SHOW_REVIEW_NOTES = false` in `src/config.js`.
- Remove `<meta name="robots" content="noindex">` from `index.html`.
