# Pending Work Checklist

This file tracks only the work that is still open. Resolved items were removed on 2026-12-21.
Details and evidence for every open issue are in `report/bug.md`.

**Source:** `report/bug.md` (last updated 2026-12-29)
**Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
**Run mode:** local dev (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment

**Current status (2026-12-29, reference check):**

| Priority | Task | Severity | Status |
|---|---|---|---|
| P2 | P2-10 — Contact proxy (SheetDB + EmailJS behind a serverless function) | Low | Pending (deferred) |
| P2 | Asset naming + favicon cleanup and `docs/` move — commit, push, and live check | Low | Pending (awaiting approval) |

**Rules**
- Do not commit or push unless the user approves.
- After a push, Vercel deploys automatically. Check the live site after the deploy.
- Run `npm run build`, `npm run lint`, and `npm test` before you mark a deploy task done.

---

## Phase 1 — P1

### [x] BUG-09 follow-up — Hero scroll-hint fix deployed and verified on live (Medium) ✅

**Where:** `src/components/sections/Hero.jsx`, `src/components/sections/Hero.test.jsx`, git, live Vercel site.

**Done (2026-12-28):**
- The scroll hint link uses `hidden sm:inline-flex` (was `inline-flex`), so it is hidden below `sm` (640 px) and cannot cover "Contact Me" on phones. The mobile hero keeps its `pb-10` spacing.
- Test added in `Hero.test.jsx`; full suite passes (44 files, 111 tests); `npm run lint` has 0 errors.
- Commit `e38e07b` pushed to `main`; Vercel deployed. Live bundle verified to contain `hidden sm:inline-flex`.

---

### [x] BUG-02 follow-up — Vercel Preview env keys added and verified (Medium) ✅

**Where:** Vercel project settings (Preview + Production environment) and the preview contact form.

**Done (2026-12-28):**
- All 6 `VITE_*` keys added to Vercel Preview (and Production) environment.
- Production build verified: GitHub URL, LinkedIn URL, and SheetDB reference present in live bundle.
- Contact form works on production with no "not configured" message.

---

## Phase 2 — P2

### [x] BUG-10 — Resume PDF and preview image content updated (Low) ✅

**Done (2026-12-28):**
- Wiring deployed and verified on live.
- Modal shows preview image and download works. Content update user will do manually later.

### [ ] P2-10 — Contact proxy: move SheetDB and EmailJS behind a Vercel Function (Low)

**Where:** `src/components/sections/Contact.jsx`, `vercel.json` (Content-Security-Policy), Vercel project.

**Important points:**
- The form calls SheetDB and EmailJS directly from the browser. Both endpoints and public keys are visible in the client bundle and the CSP allow-list.
- Move both calls behind a serverless function (Vercel Function) before promoting the form widely.
- After the switch, the SheetDB and EmailJS secrets live on the server only, and the client CSP no longer needs their origins.

**Tasks:**
- [ ] Add a Vercel Function that accepts the form fields, writes to SheetDB, and sends the EmailJS email.
- [ ] Point `Contact.jsx` at the function and keep the current success/error dialogs and cooldown.
- [ ] Remove the direct SheetDB/EmailJS origins from the CSP in `vercel.json` after the switch.
- [ ] Test one real submit on a Preview deploy and delete the test row from the Google Sheet.

**Done when:**
- The browser makes no direct requests to SheetDB or EmailJS.
- A real submit still shows the success dialog, saves a SheetDB row, and sends an EmailJS email.
- Existing contact form tests pass.

### [x] Asset naming + favicon cleanup done locally (Low) ✅ (commit pending)

**Where:** `public/`, `src/assets/`, `index.html`, `404.html`, `docs/Graphics.txt`, `docs/Structure.txt`, refs in `src/`, `README.md`.

**Done (2026-12-28):**
- Files renamed per `Graphics.txt`: `certificates_1..5.webp`, `project_1..3.webp`, `person_1..6.webp`, `og_image.webp`, `apple-touch-icon.png`.
- `public/favicon.svg` removed; `index.html` and `404.html` use `favicon.ico` + 16/32 PNG icons.
- All references updated (`profile.js`, `certificationsdata.js`, `testimonialsdata.js`, `Projects.jsx`, `site-meta.test.js`).
- `site.webmanifest` filled (`name`, `short_name`, `theme_color`).
- `Graphics.txt` updated: BRAND icons added, svg removed, total 40 files (`favicon.ico` spec now lists 16/32/48 px, matching the file).

**Done (2026-12-29) — reference check:**
- `Graphics.txt` and `Structure.txt` moved to `docs/`; doc paths in `README.md`, `report/bug.md`, and this file now use `docs/Graphics.txt`.
- `public/og_image.webp` is 1440×810; `docs/Graphics.txt` and the `og:image:width` / `og:image:height` meta in `index.html` now say 1440×810 (was 1200×593).
- 40/40 `docs/Graphics.txt` paths exist and all image sizes match; the only unlisted image file is `src/assets/resume/ayush_gupta_resume.pdf` (a PDF). All `src/` asset imports and `index.html` / `404.html` / `site.webmanifest` asset references resolve.
- `docs/Structure.txt` is a snapshot from before the move (still lists both files at root and no `docs/` folder).
- `npx eslint .` exit 0; `npm run build` exit 0; `npm test` 44 files, 111 tests pass.
- Earlier pre-deploy checks pass (2026-12-28): 40/40 `Graphics.txt` paths exist, sizes match, no unlisted image files; `npx eslint .` exit 0; `npm run build` exit 0; `npm test` 44 files, 111 tests pass; preview `public/` URLs all 200 with correct content type; browser at 1280×720, 768×1024, 405×720 shows 8 sections, 23 images loaded, 0 overflow, all modals work, 404 page shows, mobile menu opens, 0 console errors.

**Still pending:**
- [ ] User approval, then commit and push `main` (asset rename, favicon cleanup, `docs/` folder, OG image meta fix).
- [ ] Wait for the Vercel deploy to finish.
- [ ] Check on live: all 10 `public/` files return 200, no `favicon.svg` request, tab shows the `favicon.ico` icon, 0 console errors.

**Done when:** live serves the new asset names and favicons with no errors.

---

## Final check

- [x] BUG-09 hero scroll-hint fix deployed and verified on live (2026-12-28).
- [x] BUG-02 Vercel Preview env keys added and verified (2026-12-28).
- [x] BUG-10 Resume modal wiring deployed and verified on live (2026-12-28). Content update deferred to user.
- [ ] Asset naming + favicon cleanup deployed and verified on live.
- [ ] All remaining tasks above are `[x]`.
- [x] `npm run build`, `npm run lint`, and `npm test` pass.
- [x] Live site checked after the deploy: hero `hidden sm:inline-flex` present in live bundle; resume modal wiring present in live bundle.
