# Pending Bug Report

- **Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
- **Review started:** 2026-12-16
- **Last updated:** 2026-12-29 (reference check + `docs/` move)
- **Reviewed against:** working tree (`src/`, `public/`, `index.html`, config files) and live site `https://www.aayushguptadev.in/`
- **Run mode:** local dev server (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment (headed Chrome)

This report lists only the open work. Earlier issues BUG-01 … BUG-10 are resolved and were removed; the git history keeps the old details.

**Status summary (2026-12-29):**

| Priority | Issue | Severity | Status |
|---|---|---|---|
| P2 | P2-10 — Contact form calls SheetDB and EmailJS directly from the browser | Low | Open (deferred) |
| P2 | Asset naming + favicon cleanup and `docs/` move are local only; pending commit, push, and live check | Low | Open (pending approval) |

---

## Pending issues

### P2-10 — Open (deferred) — Contact form calls SheetDB and EmailJS directly from the browser

**Where:** `src/components/sections/Contact.jsx`, `vercel.json` (Content-Security-Policy), Vercel project.

**What happens:** The browser posts the form data directly to SheetDB and EmailJS. Both endpoints and the public keys are visible in the client bundle and the CSP allow-list.

**Expected:** move both calls behind a serverless function (Vercel Function) before promoting the form widely. The server function holds the keys; the browser calls only the site's own function.

**Done when:**
- The browser makes no direct requests to SheetDB or EmailJS.
- A real submit still shows the success dialog, saves a SheetDB row, and sends an EmailJS email.
- The CSP in `vercel.json` no longer allows direct SheetDB/EmailJS calls.
- Existing contact form tests pass.

---

### Asset naming + favicon cleanup — Open (pending approval) — Changes are local only

**Where:** `public/`, `src/assets/`, `index.html`, `404.html`, `docs/Graphics.txt`, `docs/Structure.txt`, `src/config/profile.js`, `src/config/certificationsdata.js`, `src/config/testimonialsdata.js`, `src/components/sections/Projects.jsx`, `src/test/site-meta.test.js`, `public/site.webmanifest`, `README.md`.

**Done locally (2026-12-28):**
- Asset files renamed to match `Graphics.txt`: `certificates_1..5.webp`, `project_1..3.webp`, `person_1..6.webp`, `og_image.webp`, `apple-touch-icon.png`.
- All code, HTML, test, and config references now use the new names.
- `public/favicon.svg` is removed. `index.html` and `404.html` use `favicon.ico` as the main favicon plus the 16/32 PNG icons.
- `public/site.webmanifest` has `name`, `short_name`, and `theme_color` (`#0d182e`).
- `Graphics.txt` is updated (BRAND icons added, svg removed, total 40 files; `favicon.ico` spec now lists 16/32/48 px, which matches the file).

**Done locally (2026-12-29) — reference check:**
- `Graphics.txt` and `Structure.txt` moved to `docs/`. Doc paths in `README.md`, this file, and `report/checklist.md` now use `docs/Graphics.txt`. `docs/Structure.txt` is a snapshot from before the move (it still lists both files at root and has no `docs/` folder).
- `public/og_image.webp` is 1440×810 (old spec said 1200×593). `docs/Graphics.txt` and the `og:image:width` / `og:image:height` meta in `index.html` now say 1440×810.
- `docs/Graphics.txt` has 40 entries; all 40 paths exist and all image sizes match the spec. The only unlisted image file is `src/assets/resume/ayush_gupta_resume.pdf` (a PDF, not a graphic).
- All `src/` asset imports and all `index.html`, `404.html`, and `public/site.webmanifest` asset references resolve.
- `npx eslint .` exit 0; `npm run build` exit 0; `npm test` 44 files, 111 tests pass.
- Earlier pre-deploy verification (2026-12-28): all 40 `Graphics.txt` paths exist and no image file is unlisted; image sizes match the spec. `npx eslint .` exit 0; `npm run build` exit 0; `npm test` 44 files, 111 tests passed. Preview server: all `public/` URLs return 200 with the right content type. Browser at 1280×720, 768×1024, 405×720: 8 sections render, 23 images load, 0 broken, 0 horizontal overflow, Resume/About/Project/Certificate modals open and close, `/some-unknown-page` shows "Page not found", mobile menu opens, 0 console/page errors.

**Still pending:**
- User approval, then commit and push `main` (includes the asset rename, favicon cleanup, `docs/` folder, and the OG image meta fix).
- Wait for the Vercel deploy to finish.
- Verify on live: all `public/` asset URLs return 200, no `favicon.svg` request, and the tab shows the `favicon.ico` icon.

**Done when:** live serves the new asset names and favicons with 0 console errors.

---

## Not verified yet

- (none)
