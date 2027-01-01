# Pending Work Checklist

Open work only. Details: `report/bug.md`.
**Updated:** 2027-01-01

| Priority | Task | Status |
|---|---|---|
| P2 | Commit the staged change in `src/config/firecrackersdata.js` (`particlesPerBurst` 45 → 50) | Awaiting user |
| P2 | Push `main` to `origin/main` (1 local commit: `2c66c6e Fire Cracker animation implement`) | Awaiting user |
| P2 | Push `.env.prod` vars to Vercel: `SHEETDB_URL`, `EMAILJS_*`, `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER` | Awaiting user |
| P2 | Live checks (WhatsApp button, assets/favicons, one real contact submit, firecrackers background) | Needs deploy |

**Rules**
- Commit and push only after user approval.
- Run `npm run lint`, `npm run build`, and `npm test` before marking a deploy task done.

**Fixed locally (2027-01-01)**
- New Year firecrackers background: config `src/config/firecrackersdata.js`, component `src/components/ui/Firecrackers.jsx`, layout helper `src/utils/firecrackerLayout.js`, mounted in `src/App.jsx`. Always on by default, theme-aware colors, full-screen spread, slow rockets, mobile tuning, reduced-motion support. Committed in `2c66c6e` on `main`.
- Tests added: `firecrackersdata.test.js`, `Firecrackers.test.jsx`, `src/test/firecracker-layout.test.js`.
- Layout helper and test moved to match project structure (`src/utils/`, `src/test/`).
- UX checked on desktop 1280×720, tablet 768×1024, mobile 405×720 in light and dark. Colors, readability, clicks, fixed background on scroll, and frame timing checked.
- `docs/` folder removed. Test screenshots removed from `report/`.

**Fixed locally (2026-12-30)**
- Docs move: `.gitignore` entry for `docs/` added; folder now removed.
- Copy/README polish: contact subtitle fixed, README anchors and tech stack updated.
- P2-10 contact proxy: added `api/contact.js`. `Contact.jsx` calls `/api/contact` only. CSP in `vercel.json` and `index.html` set to `connect-src 'self'`. Tests added.
- Reference cleanup: removed unused `@emailjs/browser` dependency. Env files: `.env.local` for local dev credentials, `.env.prod` for production values pushed to Vercel. Names: `SHEETDB_URL`, `EMAILJS_*`, `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER`. Vite `envPrefix` exposes only the three client vars. All README, manifest, and asset links checked; all resolve.

**Re-verified (2027-01-01):** 49 test files and 138 tests pass. Build exit 0. ESLint exit 0 on changed files. `api/contact.js` exists, `docs/` is gone, `.env.local` and `.env.prod` exist. Branch `main` is ahead of `origin/main` by 1 commit. One staged change is not committed yet. Open items are commit, push, deploy, and live checks only.

---

## Tasks

### [ ] Commit and push local fixes
- [x] Firecracker feature is committed on `main` (`2c66c6e`). Branch `firecracker` also exists.
- [ ] Review the staged change (`particlesPerBurst` 45 → 50) in `src/config/firecrackersdata.js`.
- [ ] Commit the staged change.
- [ ] Push `main` to `origin/main`.

### [ ] Vercel env vars (Preview + Production)
- [ ] Source: `.env.prod` (local dev values stay in `.env.local`).
- [ ] Remove old `VITE_*` vars.
- [ ] Add `SHEETDB_URL`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`.
- [ ] Add `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER`.

### [ ] Live checks
- [ ] WhatsApp button shows on live.
- [ ] 10 `public/` files return 200, no `favicon.svg` request, `favicon.ico` shows, 0 console errors.
- [ ] One real contact submit on Preview: browser calls only `/api/contact`, row saved, email sent. Delete the test row.
- [ ] Firecrackers background shows on live desktop, tablet, and mobile in light and dark, content stays clickable, 0 console errors.
