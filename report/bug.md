# Pending Bug Report

Open issues only.
**Updated:** 2027-01-01

| Priority | Issue | Status |
|---|---|---|
| P2 | Contact proxy needs Vercel env vars and a real Preview submit | Open (needs deploy) |
| P2 | WhatsApp button needs commit, push, and live check | Open (awaiting user) |
| P2 | New Year firecrackers background needs commit, push, and live check | Open (awaiting user) |

---

### Contact proxy — Open (needs deploy)
- **Where:** `api/contact.js`, Vercel project settings.
- **State:** Code, CSP, and tests are done locally. Browser calls only `/api/contact`.
- **Pending:** Push the `.env.prod` values (`SHEETDB_URL`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`) to Vercel (Preview + Production). Finish: one real Preview submit works and the test row is deleted.

### WhatsApp button — Open (awaiting user)
- **Where:** `src/components/ui/WhatsAppButton.jsx`, Vercel settings.
- **State:** Locally verified. The old `docs/` folder is removed (2027-01-01) and `.gitignore` ignores `docs/`.
- **Pending:** Commit and push. Add `GITHUB_URL`, `LINKEDIN_URL`, and `WHATSAPP_NUMBER` from `.env.prod` in Vercel. Finish: button shows on live, 10 `public/` files return 200, no `favicon.svg` request, `favicon.ico` shows, 0 console errors.

### New Year firecrackers background — Open (awaiting user)
- **Where:** `src/config/firecrackersdata.js`, `src/components/ui/Firecrackers.jsx`, `src/utils/firecrackerLayout.js`, `src/App.jsx`, and their tests.
- **State:** Done locally and staged on branch `firecracker`. Always-on full-page background, behind all content, theme-aware colors, reusable config.
- **Local checks (2027-01-01):** 49 test files and 138 tests pass. Build exit 0. ESLint exit 0 on changed files. Desktop 1280×720, tablet 768×1024, mobile 405×720 checked in light and dark: text readable, clicks work, no horizontal scroll, 0 console errors. Mobile-viewport frame sample: 180 frames in 3s, max 17.1ms.
- **Pending:** Commit and push after approval. Live check: animation shows on desktop, tablet, and mobile in both themes, content stays clickable, 0 console errors.

