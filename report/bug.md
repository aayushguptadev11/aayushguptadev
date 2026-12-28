# Pending Bug Report

- **Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
- **Review started:** 2026-12-16
- **Last updated:** 2026-12-28
- **Reviewed against:** working tree (`src/`, `public/`, `index.html`, config files) and live site `https://www.aayushguptadev.in/`
- **Run mode:** local dev server (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment (headed Chrome)

This report lists only the open work. Earlier issues BUG-01 … BUG-09 are resolved and were removed on 2026-12-21; the git history keeps the old details.

**Status summary (2026-12-28):**

| Priority | Issue | Severity | Status |
|---|---|---|---|
| P1 | BUG-09 follow-up — hero scroll-hint fix is local only; pending push and live check | Medium | Open (pending deploy) |
| P1 | BUG-02 follow-up — six `VITE_*` keys missing in Vercel Preview | Medium | Open |
| P2 | BUG-10 — Resume PDF and preview image content do not match the site | Low | Open (preview/download wiring done; content waits for user) |
| P2 | P2-10 — Contact form calls SheetDB and EmailJS directly from the browser | Low | Open (deferred) |

---

## Pending issues

### BUG-09 follow-up — Open (deploy) — Hero scroll-hint fix is local only; live still runs the old build

**Where:** working tree (`src/components/sections/Hero.jsx`, `src/components/sections/Hero.test.jsx`), git, live Vercel site.

**Fixed locally (2026-12-21):**
- The scroll hint link now uses `hidden sm:inline-flex` instead of `inline-flex`, so it is hidden below `sm` (640 px) and cannot cover the "Contact Me" button on phones. The mobile hero keeps its `pb-10` spacing.
- `Hero.test.jsx` has a test for the hidden hint; it failed before the change and passes now.
- Full suite passes (44 files, 111 tests as of 2026-12-28); `npm run lint` has 0 errors.
- Local dev Chrome (agent-browser): at 390×844 and 430×932 (dark + light) the hint has `display: none`, the hit test at the centre of "Contact Me" returns the link, and there is no horizontal overflow. At 360×800 and 320×568 the hint is absent; the button gets the hit after scrolling into view. At 1280×900 the hint still shows (`display: flex`) and the button works.

**Still pending:**
- Commit and push `main` (user approval is required).
- Wait for the Vercel deploy to finish.
- Verify on live at 390×844 and 430×932 (dark + light): the hint is hidden and "Contact Me" is tappable; at 1280×900 the hint still shows; 0 console errors.
- Live check on 2026-12-21 before the push: the hint still has `display: flex` at 390×844.

**Done when:** live bundle hash matches `dist/index.html` and the live checks above pass.

---

### BUG-02 follow-up — Open — Vercel Preview contact form is not configured

**Where:** Vercel project settings (Preview environment) and the preview contact form.

**What happens:**
- Production keys are set and a real live submit passed on 2026-12-17 (success dialog, SheetDB row saved and deleted, EmailJS returned success).
- The six `VITE_*` keys are still missing in Vercel **Preview**: `VITE_SHEETDB_URL`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`.
- Without them the preview form shows "Contact form is not configured". Env vars are baked in at build time, so Preview must be redeployed after adding them.

**Expected:** the Preview contact form works like Production.

**Done when:**
- Preview form shows no "Contact form is not configured" message and 0 missing-env warnings in the console.
- One real Preview submit shows the success dialog, saves a SheetDB row, and sends an EmailJS email.
- The test row is deleted from the Google Sheet.

---

### BUG-10 — Open — Resume PDF and preview image content do not match the portfolio

**Where:** `src/assets/resume/ayush_gupta_resume.pdf` (download) and `src/assets/resume/ayush_gupta_preview.webp` (preview image shown in `ResumeModal`).

**Fixed locally (2026-12-28):**
- `ResumeModal` shows `ayush_gupta_preview.webp` as the preview image. The old PDF `<iframe>` and its URL params are removed.
- The Download button serves `ayush_gupta_resume.pdf` with `download='ayush_gupta_resume.pdf'`. `AboutModal` download uses the same PDF.
- Rewired in headed Chrome at 1280×720, 768×1024, 405×720 (dark + light): preview image loads, no horizontal overflow, download saves `ayush_gupta_resume.pdf` (MD5 matches the source).
- Full suite passes: 44 files, 111 tests.

**Still pending:** the PDF and preview image content are old (see below). The user will update both files later. These local changes are not pushed yet.

**What happens (mobile, headed Chrome, iPhone 14 390×844, 2026-12-18):**
- The Resume PDF shows the email `aayushgupta1234@gmail.com`, while the Contact section and Footer show `aayushguptadev@zohomail.in`.
- The Resume lists "Fullstack Web Development Intern — Unified Mentor Pvt. Ltd. — Jun 2024 - Present". The About modal lists "Full Stack Development Intern — Unified Mentor — 3-Month Virtual Internship" and does not list ExpertsofDeals, which the hero/About text says is the current role.
- The Resume lists projects "Star Test System" and "Merit Tracker System"; the portfolio shows HG Blogs, Sift and Star Test System (no Merit Tracker System).
- The user will update the PDF later.

**Expected:** the Resume PDF matches the current site data: contact email, current role/experience, and the 3 current projects.

**Suggested fix:** regenerate `ayush_gupta_resume.pdf` and `ayush_gupta_preview.webp` from the current profile data. Keep the PDF a text-selectable A4 PDF, ATS-readable.

**Evidence:** found on 2026-12-18. The old QA screenshot folder (`report/mobile-test/screenshots/`) was removed from the repo.

**Done when:**
- The Resume PDF and preview image emails match the Contact section email.
- Experience and projects in both files match the site data.
- The Resume modal shows the new preview image in dark and light mode at 1280×720, 768×1024, 405×720; the Download link returns 200.

---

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

## Not verified yet

- Preview contact form submit test (waits for BUG-02 follow-up).
- Live mobile hero after the next deploy (waits for BUG-09 follow-up).
- Resume PDF and preview image content after both files are updated (waits for BUG-10). The modal preview and download flow is already verified (2026-12-28).
