# Fix Checklist — `report/bug.md`

Use this file to track fixes. Details and evidence for every bug are in `report/bug.md`.
Mark a task only after its "Done when" check passes.

**Source:** `report/bug.md` (last updated 2026-12-18)
**Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
**Run mode:** local dev (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment

**Current status (2026-12-18):**

| Priority | Bug / task | Severity | Status |
|---|---|---|---|
| P0 | BUG-07 — push local `main`, live serves old build | High | Open |
| P1 | BUG-09 — Hero SCROLL indicator overlaps Contact Me button | Medium | Open |
| P1 | BUG-02 follow-up — Vercel Preview env keys | Medium | Partial (Production done) |
| P2 | BUG-10 — Resume PDF content out of date | Low | Open |
| Resolved | BUG-01, BUG-02 (local), BUG-03, BUG-04, BUG-05, BUG-06, BUG-08 | — | Done |

**Rules**
- Do not push `main` until all P0 tasks are `[x]`.
- After a push, Vercel deploys automatically. Check the live site after deploy.
- Run `npm run build`, `npm run lint`, and `npm test` before you mark the final task.
- Do not commit or push unless the user approves (BUG-07 is on hold).

---

## Phase 0 — P0 Blockers (fix before going live)

### [ ] BUG-07 — Push local commits so live gets the current build (High)

**Where:** git state (`main` is ahead of `origin/main`) and Vercel deployment.

**Important points:**
- Read this first: the live site `https://www.aayushguptadev.in/` still serves the old build (old projects, old resume, old footer).
- Unpushed commits at review time: `49b95bf` (project details update) and `dce272f` (mobile design update).
- Live HTML loaded `assets/index-D_F-XdMu.js`; local `npm run build` emitted `assets/index-uKNfviHY.js`.
- BUG-05 code (hard 404 + 404 title) is ready locally but not live yet. It will go live with this push.
- Optional: finish BUG-09 (Phase 1) before pushing so the mobile hero fix goes out in the same deploy.
- User approval is required before any commit or push.

**Tasks:**
- [ ] Confirm the user approves the push.
- [ ] Run `npm run build`, `npm run lint`, and `npm test`. All must pass.
- [ ] Run `git status -sb` and `git log origin/main..main --oneline`. Confirm the commits to push.
- [ ] Run `git push origin main`.
- [ ] Wait for the Vercel deploy to finish (green).
- [ ] Compare the JS bundle hash in live HTML with `dist/index.html`.
- [ ] Open an unknown path (for example `/does-not-exist`): live must return HTTP 404 and show the 404 title.
- [ ] Check the live site on desktop and mobile in light and dark mode: 0 console errors.

**Done when:**
- `git status -sb` shows `main...origin/main` with no "ahead".
- Live bundle hash matches `dist/index.html`.
- Live shows 3 projects and the current `Resume.pdf`.
- Unknown path returns HTTP 404 with title `Page not found | Ayush Gupta`.
- Live desktop and mobile load with 0 console errors.

---

## Phase 1 — P1 Before or right after deploy

### [ ] BUG-09 — Fix Hero SCROLL indicator overlapping "Contact Me" on mobile (Medium)

**Where:** `src/components/sections/Hero.jsx` (scroll indicator: `absolute bottom-8 left-1/2`).

**Important points:**
- On tall phones the hero fits in the first screen, so the SCROLL hint shows.
- At 390×844 and 430×932 the indicator overlaps the "Contact Me" button by 32 px.
- Measured boxes at 390×844: button y 687–739, SCROLL link y 706.7–746.7 (x 150–240).
- The indicator also blocks taps. Tapping the centre of "Contact Me" fails with `covered by <a.absolute.bottom-8 inside section#home>`.
- At 360×800 and 320×568 the hero is taller than the viewport, so the hint is hidden and there is no overlap.
- Evidence: `report/mobile-test/screenshots/01-hero-dark.jpg` and `20-hero-light.jpg`.

**Tasks:**
- [ ] Add bottom padding to the mobile hero content (for example `pb-20`) so the button clears the indicator, OR hide the SCROLL indicator below `sm`.
- [ ] If the hero becomes taller than the viewport after the fix, confirm `showScrollHint` hides the indicator as designed.
- [ ] Add or update a test in `src/components/sections/Hero.test.jsx` for the mobile safe layout (or the hidden hint below `sm`).
- [ ] Check both dark and light mode at 390×844 and 430×932.

**Done when:**
- No overlap between the SCROLL indicator and the "Contact Me" button at 390×844 and 430×932.
- A tap on the centre of "Contact Me" is received by the button (no "covered by" error).
- 360×800 and 320×568 still have no overlap and no horizontal overflow.
- Tests pass.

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

## Phase 2 — P2 Content polish (can wait)

### [ ] BUG-10 — Update the Resume PDF to match the portfolio (Low)

**Where:** `src/assets/pdf/Resume.pdf` (shown in `ResumeModal`).

**Important points:**
- Resume shows the email `aayushgupta1234@gmail.com`; Contact and Footer show `aayushguptadev@zohomail.in`.
- Resume says "Fullstack Web Development Intern — Unified Mentor Pvt. Ltd. — Jun 2024 - Present".
- About modal says "Full Stack Development Intern — Unified Mentor — 3-Month Virtual Internship" and does not list ExpertsofDeals as the current role.
- Resume projects: "Star Test System" and "Merit Tracker System". Site projects: HG Blogs, Sift, Star Test System (no Merit Tracker).
- The Resume must use the same profile data as the site.
- Evidence: `report/mobile-test/screenshots/32-resume-modal-light.jpg`.

**Tasks:**
- [ ] Regenerate `Resume.pdf` with the current email (`aayushguptadev@zohomail.in`).
- [ ] Update experience to match the About modal: ExpertsofDeals as current, Unified Mentor as a 3-month internship.
- [ ] Update the projects list to the 3 current projects: HG Blogs, Sift, Star Test System.
- [ ] Replace `src/assets/pdf/Resume.pdf` (keep it a text-selectable A4 PDF, ATS-readable).
- [ ] Open the Resume modal in dark and light mode at 390×844: the PDF loads and the download works.

**Done when:**
- The Resume PDF email matches the Contact section email.
- Experience and projects match the site data.
- The Resume modal shows the new PDF in dark and light mode; the Download link returns 200.

---

## Phase 3 — Resolved (verified, keep `[x]`)

### [x] BUG-01 — Hide dead "Code" buttons on project cards (High, resolved 2026-12-17)
- **Files:** `src/components/sections/Projects.jsx`, `src/config/projectdata.js`
- **What was done:** 3 projects now have real repo URLs (`HG-Blogs`, `Sift`, `Star-Test-System`); Code link is wrapped in `{project.github && (...)}`.
- **Guards:** `src/test/project-links.test.jsx`, `src/test/project-code-guard.test.jsx`.
- **Verified:** each card links to its own repo; a `github: null` project shows no Code button and no `<a>` without `href`.

### [x] BUG-02 — `.env` missing; contact form and social links disabled (High, resolved 2026-12-16)
- **Files:** `.env`, `.env.example`, `src/components/sections/Contact.jsx`, `src/config/navigation.js`
- **What was done:** `.env` has all 6 keys (git-ignored). Google Sheet headers set. EmailJS template fixed. Form submit passed locally and live (row deleted). Social links render from env.
- **Remaining:** Vercel Preview keys — tracked in Phase 1 above.

### [x] BUG-03 — Stale README and report references (Medium, resolved 2026-12-17)
- **File:** `README.md`
- **What was done:** links point only to existing files, project counts match 3 projects, AOS duration is 200 ms desktop / 150 ms mobile, `.env` and social-link notes match the workspace.

### [x] BUG-04 — "View All" labels show total count; Certifications toggle lacks `aria-expanded` (Low, resolved 2026-12-17)
- **Files:** `src/components/sections/Projects.jsx`, `src/components/sections/Certifications.jsx`, config files
- **What was done:** labels show the hidden count (for example "View All (2)"); Certifications toggle has `aria-expanded={showAll}` and `type='button'`.
- **Tests:** `src/components/sections/Certifications.test.jsx`, `src/test/projects-view-all.test.jsx`.

### [x] BUG-05 — Soft 404: unknown paths return HTTP 200 and use home title (Low, resolved locally 2026-12-17)
- **Files:** `src/components/feedback/NotFound.jsx`, `vercel.json`, `404.html`, `vite.config.js`
- **What was done:** catch-all rewrite removed; `404.html` added as a Vite entry; NotFound sets and restores the title `Page not found | Ayush Gupta`.
- **Tests:** `src/components/feedback/NotFound.test.jsx`, `src/test/vercel-config.test.js`.
- **Remaining:** live HTTP 404 check waits for the next deploy (phase 0 / BUG-07).

### [x] BUG-06 — Contact submit error does not clear on field edit (Low, resolved 2026-12-17)
- **File:** `src/components/sections/Contact.jsx` (`handleChange`)
- **What was done:** editing any field clears that field error and the `submit` error.
- **Test:** added in `src/components/sections/Contact.test.jsx`.

### [x] BUG-08 — `.env.example` starts with `[TEMPLATE]` (Low, resolved 2026-12-17)
- **File:** `.env.example`
- **What was done:** first line is now `# Copy this file to .env and fill in your own values.`; file is still tracked.

---

## Final check before marking live

- [ ] All P0 tasks are `[x]` (BUG-07).
- [ ] All P1 tasks are `[x]` (BUG-09, BUG-02 Preview keys).
- [ ] P2 tasks are `[x]` or accepted as remaining (BUG-10).
- [ ] `npm run build` passes.
- [ ] `npm run lint` passes with 0 errors.
- [ ] `npm test` passes.
- [ ] `git push origin main` done and Vercel deploy is green.
- [ ] Live site checked: bundle hash matches, 0 console errors, 3 projects, Resume download works.
- [ ] Live unknown path returns HTTP 404 with the 404 title.
- [ ] Mobile hero at 390×844: SCROLL indicator does not overlap "Contact Me".
