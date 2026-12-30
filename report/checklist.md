# Pending Work Checklist

Open work only. Details: `report/bug.md`.
**Updated:** 2026-12-30

| Priority | Task | Status |
|---|---|---|
| P2 | Commit and push local fixes (`feat/content-update`) | Awaiting user |
| P2 | Push `.env.prod` vars to Vercel: `SHEETDB_URL`, `EMAILJS_*`, `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER` | Awaiting user |
| P2 | Live checks (WhatsApp button, assets/favicons, one real contact submit) | Needs deploy |

**Rules**
- Commit and push only after user approval.
- Run `npm run lint`, `npm run build`, and `npm test` before marking a deploy task done.

**Fixed locally (2026-12-30)**
- Docs move: `docs/` deletion and `.gitignore` entry are staged.
- Copy/README polish: contact subtitle fixed, README anchors and tech stack updated.
- P2-10 contact proxy: added `api/contact.js`. `Contact.jsx` calls `/api/contact` only. CSP in `vercel.json` and `index.html` set to `connect-src 'self'`. Tests added.
- Reference cleanup: removed unused `@emailjs/browser` dependency. Env files: `.env.local` for local dev credentials, `.env.prod` for production values pushed to Vercel. Names: `SHEETDB_URL`, `EMAILJS_*`, `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER`. Vite `envPrefix` exposes only the three client vars. All README, manifest, and asset links checked; all resolve.

**Re-verified (2026-12-30):** all local fixes pass. Open items are deploy steps only.

**Checks:** lint exit 0, build exit 0, no provider URLs in `dist/`, 46 test files and 128 tests pass. Headed browser submit with mocked `/api/contact` shows the success dialog, calls only `/api/contact`, 0 console/page errors.

---

## Tasks

### [ ] Commit and push local fixes
- [ ] Review changes on `feat/content-update`.
- [ ] Commit and push. Decide `main` or feature branch.

### [ ] Vercel env vars (Preview + Production)
- [ ] Source: `.env.prod` (local dev values stay in `.env.local`).
- [ ] Remove old `VITE_*` vars.
- [ ] Add `SHEETDB_URL`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`.
- [ ] Add `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_NUMBER`.

### [ ] Live checks
- [ ] WhatsApp button shows on live.
- [ ] 10 `public/` files return 200, no `favicon.svg` request, `favicon.ico` shows, 0 console errors.
- [ ] One real contact submit on Preview: browser calls only `/api/contact`, row saved, email sent. Delete the test row.
