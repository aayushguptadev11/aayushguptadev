# Pending Bug Report

Open issues only.
**Updated:** 2026-12-30

| Priority | Issue | Status |
|---|---|---|
| P2 | Contact proxy needs Vercel env vars and a real Preview submit | Open (needs deploy) |
| P2 | WhatsApp button + docs move need commit, push, and live check | Open (awaiting user) |

---

### Contact proxy — Open (needs deploy)
- **Where:** `api/contact.js`, Vercel project settings.
- **State:** Code, CSP, and tests are done locally. Browser calls only `/api/contact`.
- **Pending:** Push the `.env.prod` values (`SHEETDB_URL`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`) to Vercel (Preview + Production). Local dev values stay in `.env.local`. Finish: one real Preview submit works and the test row is deleted.

### WhatsApp button + docs move — Open (awaiting user)
- **Where:** `src/components/ui/WhatsAppButton.jsx`, `docs/`, `.gitignore`, Vercel settings.
- **State:** Locally verified and staged. `.gitignore` (`docs/`) is staged with the `docs/` deletion.
- **Pending:** Commit and push. Add `GITHUB_URL`, `LINKEDIN_URL`, and `WHATSAPP_NUMBER` from `.env.prod` in Vercel. Finish: button shows on live, 10 `public/` files return 200, no `favicon.svg` request, `favicon.ico` shows, 0 console errors.
