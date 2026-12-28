# Pending Work Checklist

This file tracks only the work that is still open. Resolved items were removed on 2026-12-21.
Details and evidence for every open issue are in `report/bug.md`.

**Source:** `report/bug.md` (last updated 2026-12-28)
**Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
**Run mode:** local dev (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment

**Current status (2026-12-28):**

| Priority | Task | Severity | Status |
|---|---|---|---|
| P1 | BUG-09 follow-up — push local hero scroll-hint fix and verify on live | Medium | Pending (fix done locally, not pushed) |
| P1 | BUG-02 follow-up — Vercel Preview env keys | Medium | Pending (Vercel dashboard) |
| P2 | BUG-10 — Resume PDF and preview image content out of date | Low | Pending (preview/download wiring done 2026-12-28; content waits for user) |
| P2 | P2-10 — Contact proxy (SheetDB + EmailJS behind a serverless function) | Low | Pending (deferred) |

**Rules**
- Do not commit or push unless the user approves.
- After a push, Vercel deploys automatically. Check the live site after the deploy.
- Run `npm run build`, `npm run lint`, and `npm test` before you mark a deploy task done.

---

## Phase 1 — P1

### [ ] BUG-09 follow-up — Push the local hero scroll-hint fix and verify on live (Medium)

**Where:** working tree (`src/components/sections/Hero.jsx`, `src/components/sections/Hero.test.jsx`, `report/` docs), git, live Vercel site.

**Current state (2026-12-21):**
- Fix is done locally but not committed or pushed: the scroll hint link in `Hero.jsx` is `hidden sm:inline-flex` (was `inline-flex`), so it is hidden below `sm` (640 px) and cannot cover "Contact Me" on phones. The mobile hero keeps its `pb-10` spacing.
- Test added in `Hero.test.jsx`; full suite passes (44 files, 111 tests as of 2026-12-28); `npm run lint` has 0 errors.
- Local dev in Chrome (agent-browser): at 390×844 and 430×932 (dark + light) the hint has `display: none`, the hit test at the centre of "Contact Me" returns the link, and there is no horizontal overflow. At 360×800 and 320×568 the hint is absent; the button gets the hit after scrolling into view. At 1280×900 the hint still shows (`display: flex`).
- Live still has the old build: at 390×844 the hint has `display: flex`.

**Tasks:**
- [ ] Confirm the user approves the commit and push.
- [ ] Run `npm run build`, `npm run lint`, and `npm test`. All must pass.
- [ ] Commit the local changes and run `git push origin main`.
- [ ] Wait for the Vercel deploy to finish (green).
- [ ] Compare the JS bundle hash in live HTML with `dist/index.html`.
- [ ] On live at 390×844 and 430×932 (dark and light): hint has `display: none`, tap at the centre of "Contact Me" hits the link, no horizontal overflow.
- [ ] On live at 1280×900: hint still shows and the button works.

**Done when:**
- `git status -sb` shows `main...origin/main` with no "ahead".
- Live bundle hash matches `dist/index.html`.
- Live mobile checks pass at 390×844 and 430×932 (dark + light); desktop hint still works.
- 0 console errors on live.

### [ ] BUG-02 follow-up — Add the six `VITE_*` keys to Vercel Preview (Medium)

**Where:** Vercel project settings (Preview environment) and the preview contact form.

**Important points:**
- Local `.env` has all 6 keys: `VITE_SHEETDB_URL`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`.
- Production keys are already set. A real live submit passed on 2026-12-17: success dialog, SheetDB row saved and then deleted, EmailJS returned success.
- Preview keys are still missing. Without them the preview form shows "Contact form is not configured".
- Env vars are baked in at build time, so redeploy Preview after adding them.
- Test data must be deleted from the Google Sheet after the check.

**Tasks:**
- [ ] Add all 6 `VITE_*` values in Vercel → Settings → Environment Variables → Preview.
- [ ] Trigger a new Preview deploy.
- [ ] Open the Preview site and check the contact form renders with no "not configured" message.
- [ ] Do one real submit: check the success dialog, the SheetDB row, and the EmailJS email.
- [ ] Delete the test row from the Google Sheet.
- [ ] Confirm the Preview console has 0 missing-env warnings.

**Done when:**
- Preview form shows no "Contact form is not configured" message.
- One real Preview submit shows the success dialog, saves a SheetDB row, and sends an EmailJS email.
- The test row is deleted from the Google Sheet.

---

## Phase 2 — P2

### [ ] BUG-10 — Update the Resume PDF and preview image to match the portfolio (Low)

**Where:** `src/assets/resume/ayush_gupta_resume.pdf` (download) and `src/assets/resume/ayush_gupta_preview.webp` (preview image shown in `ResumeModal`).

**Important points:**
- Resume shows the email `aayushgupta1234@gmail.com`; Contact and Footer show `aayushguptadev@zohomail.in`.
- Resume says "Fullstack Web Development Intern — Unified Mentor Pvt. Ltd. — Jun 2024 - Present".
- About modal says "Full Stack Development Intern — Unified Mentor — 3-Month Virtual Internship" and does not list ExpertsofDeals as the current role.
- Resume projects: "Star Test System" and "Merit Tracker System". Site projects: HG Blogs, Sift, Star Test System (no Merit Tracker).
- The Resume must use the same profile data as the site.
- The preview image (`ayush_gupta_preview.webp`) has the same old content as the PDF.
- The user will update both files later.
- Wiring is done (2026-12-28): modal shows the preview image; download saves `ayush_gupta_resume.pdf`. Local only, not pushed yet.
- Evidence: found on 2026-12-18; the old QA screenshot folder was removed from the repo.

**Tasks:**
- [ ] Regenerate `ayush_gupta_resume.pdf` and `ayush_gupta_preview.webp` with the current email (`aayushguptadev@zohomail.in`).
- [ ] Update experience to match the About modal: ExpertsofDeals as current, Unified Mentor as a 3-month internship.
- [ ] Update the projects list to the 3 current projects: HG Blogs, Sift, Star Test System.
- [x] Resume download uses `src/assets/resume/ayush_gupta_resume.pdf` and the modal preview shows `src/assets/resume/ayush_gupta_preview.webp` (2026-12-28). Keep the PDF a text-selectable A4 PDF, ATS-readable.
- [x] Open the Resume modal in dark and light mode at 1280×720, 768×1024, 405×720: preview image loads, page has no horizontal overflow, and the download saves `ayush_gupta_resume.pdf` (verified 2026-12-28, headed Chrome).

**Done when:**
- The Resume PDF and preview image emails match the Contact section email.
- Experience and projects in both files match the site data.
- The Resume modal shows the new preview image in dark and light mode; the Download link returns 200.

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

---

## Final check

- [ ] All tasks above are `[x]`.
- [ ] `npm run build`, `npm run lint`, and `npm test` pass.
- [ ] Live site checked after the deploy: bundle hash matches, 0 console errors, mobile hero overlap is gone.
