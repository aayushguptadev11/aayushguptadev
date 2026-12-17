# Code Review & Bug Report

- **Project:** aayushguptadev (React 19 + Vite 8 + Tailwind CSS 4 portfolio)
- **Review date:** 2026-12-16
- **Last updated:** 2026-12-17 (BUG-04, BUG-05, BUG-06, BUG-08 resolved locally; live contact form test passed; changes not pushed yet)
- **Reviewed against:** working tree (`src/`, `public/`, `index.html`, config files) and live site `https://www.aayushguptadev.in/`
- **Run mode:** local dev server (`npm run dev`), production preview (`npm run preview`), and live Vercel deployment (headed Chrome)

**Status summary:** 7 issues resolved (BUG-01, BUG-02, BUG-03, BUG-04, BUG-05, BUG-06, BUG-08). 1 issue open: 1 High (BUG-07).

**Production verdict (2026-12-17):** Code fixes for BUG-01, BUG-03, BUG-04, BUG-05, BUG-06 and BUG-08 are ready. Only BUG-07 (push `main`, not done per user request) blocks going live.

---

## 1. Checks Run

| Check | Command | Result |
|---|---|---|
| Install | `npm install` | Pass — 237 packages, 0 vulnerabilities |
| Lint | `npm run lint` | Pass — 0 errors, 0 warnings |
| Unit tests | `npm test` | Pass — 36 files, 93 tests |
| Production build | `npm run build` | Pass — all chunks generated |
| Browser check (desktop 1440×900) | Dev + preview via Chrome | Loads, no JS runtime errors |
| Browser check (mobile 390×844) | Dev via Chrome | No horizontal overflow |
| Images | Checked all `<img>` in browser | 0 broken images |
| Interactions | Theme, navbar, mobile menu, modals, contact validation, 404 | Mostly pass (issues below) |
| Contact form (end-to-end) | Real submit via browser → SheetDB save + EmailJS send | Pass — success dialog shown, row saved in sheet, email sent, 0 console errors (verified after BUG-02 fix) |
| Live desktop check (headed Chrome, 2026-12-17) | Open `https://www.aayushguptadev.in/` at 1280×900, scroll through all sections | Pass — all sections render, 50+ requests all 200, 0 console errors, no horizontal overflow |
| Live mobile check (headed Chrome, 2026-12-17) | Viewports 390×844, 360×800, 320×568, 768×1024 | Pass — no horizontal overflow at any size, mobile menu works, sections and modals fit |
| Production readiness review (2026-12-17) | `npm run build`, `npm run lint`, `npm test` | Pass — build 2.24s; lint 0 errors; 39 test files, 100 tests pass |
| Git vs live check (2026-12-17) | `git status`, `git log origin/main..main`, compare live HTML bundle hash | Fail — `main` is 2 commits ahead of `origin/main`; live serves old hash `index-D_F-XdMu.js`, local build is `index-uKNfviHY.js` (BUG-07) |
| Static references (2026-12-17) | Check project images, Resume.pdf, favicon, `og-image.webp`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml` locally and via `curl` on live | Pass — all files exist and live return 200 |
| Env files (2026-12-17) | `sed` key names of `.env`, `git check-ignore .env`, `git ls-files` | Pass — all 6 `VITE_*` keys set, `.env` ignored and untracked; `.env.example` still has `[TEMPLATE]` (BUG-08) |

> **Update after `.env` was added:** the 4 `[Portfolio] Missing env variable` console warnings no longer appear. Contact form and social links are now active. Details in BUG-02 below.

---

## 1a. Live Verification — 2026-12-17 (headed Chrome)

**Desktop (1280×900) on `https://www.aayushguptadev.in/`:**
- Page loads with title "Ayush Gupta | Web Developer". All sections render: Hero, About, Skills, Education, Projects, Testimonials, Certifications, Contact, Footer.
- Network: 50 requests, all 200 OK. Console: 0 errors, 0 warnings.
- Dark/light theme toggle works.
- Projects filter ("Frontend") shows the 2 frontend projects; "All" restores 3.
- Project modal and Certificate modal open and close with Escape; nested dialog behavior works.
- Resume modal opens; PDF link `/assets/Resume-*.pdf` returns 200 (`application/pdf`, 87,853 bytes).
- Navbar "Contact" click scrolls to Contact (top = 40 px, below the fixed navbar).
- Back-to-top button appears after scroll.
- Security headers and asset cache from `vercel.json` present (`CSP`, `X-Frame-Options`, `HSTS`, `nosniff`).
- Unknown path `/does-not-exist` returns HTTP 200 with HTML (Vercel SPA rewrite) — confirms BUG-05.
- Project "Code" links on the live site still have no `href` (`null` on all visible cards) — confirms BUG-01 (fixed in local code on 2026-12-17; see BUG-01).
- Certifications "View All" label shows the total count (5) — confirms BUG-04.

**Mobile and tablet (headed Chrome, same session):**
- 390×844, 360×800, 320×568, and 768×1024: no horizontal overflow (`scrollWidth <= clientWidth` at every size).
- Mobile menu (hamburger) opens, shows all 9 links, closes after a link click, and scrolls to the right section.
- Header stays compact: logo, theme toggle, menu button.
- Sections stack correctly on phones (single column); Certifications use 2 columns on 768 tablet.
- Theme toggle works on mobile (light and dark).
- Projects filter wraps to a second row on small screens; cards show correctly.
- Certificate modal fits the viewport (no element outside viewport), image, arrows, and Close button visible.
- Testimonials: arrows are replaced by pagination dots on mobile; dot click changes the slide.
- Contact form and footer stack cleanly; all fields and the Send button are visible.
- Console: 0 errors during the whole mobile run. Network: all site requests 200. (One 404 for `/assets/undefined` came from the agent's own test fetch, not from the site.)

**Screenshots reviewed (mobile):** Hero, open mobile menu, Projects, Contact, footer, Certifications modal at 390×844; Certifications at 360 and 320; Certifications/Testimonials at 768.

---

## 2. Issues Found

### BUG-01 — RESOLVED — Project "Code" buttons are dead links

**Where:** `src/components/sections/Projects.jsx` (project card actions)

**What happens:**
- Every project in `src/config/projectdata.js` has `github: null`.
- `ProjectModal.jsx` correctly hides "View Code" when `project.github` is null.
- But the project card in `Projects.jsx` renders the Code button without a guard:

```jsx
<a href={project.github} ...>
  <FaGithub /> <span>{PROJECTS_SECTION.codeLabel}</span>
</a>
```

**Observed in browser (dev, production preview, and live site 2026-12-17):**
- All visible project cards (3 now, after the 2026-12-17 project update) show a styled **Code** button with `href = null` (no `href` attribute).
- Clicking it does nothing. It is not reachable by keyboard because `<a>` without `href` is not focusable.
- Re-checked 2026-12-17: the latest local commit (`49b95bf`) did not add the guard, so the bug is still in the ready-to-push code. The existing `project-links.test.jsx` only checks that the link is not the GitHub profile root; it does not catch a missing `href`.

**Expected:** Hide the Code button when `project.github` is `null`, same as `ProjectModal`.

**Suggested fix:** Wrap the Code link in `{project.github && (...)}`. Add a test that no card renders a Code link without an `href`.

**Resolution (verified 2026-12-17):**
- The 3 projects in `projectdata.js` now have their public repo URLs: `HG-Blogs`, `Sift`, and `Star-Test-System` (all under `https://github.com/aayushguptadev11/`).
- `Projects.jsx` now wraps the Code link in `{project.github && (...)}`, so a project without a repo URL shows no Code button.
- `src/test/project-links.test.jsx` checks that each card links to its own repo URL. `src/test/project-code-guard.test.jsx` checks that a `github: null` project shows no Code button and no `<a>` without `href`.
- Tests pass (101 tests).

---

### BUG-02 — RESOLVED — `.env` was missing; contact form and social links were disabled

**Where:** project root, `.env.example`, `src/components/sections/Contact.jsx`, `src/config/navigation.js`

**What happens:**
- No `.env` file exists in the workspace.
- `Contact.jsx` shows **"Contact form is not configured. Please check environment variables."** and blocks all submissions.
- `HERO_SOCIAL_ICONS` and `SOCIAL_LINKS` are empty/blank, so the Hero and Footer render **no GitHub or LinkedIn links**.
- Dev console logs 4 missing-env warnings on load while running `npm run dev`.
- `.env.example` has a stray first line `[TEMPLATE]`, which is not a valid dotenv comment. It is ignored today but should be `# [TEMPLATE]` (or removed) so copies are clean.

**Expected:** Local `.env` created from `.env.example` with real values, like README claims. Deployed env vars must also be set (already tracked as P0-06 in README).

**Note:** This is not a code crash. With env missing, the UI degrades intentionally. But the README says "local `.env` has all six `VITE_*` values (2026-12-08)", which is not true for the current workspace.

**Resolution (verified 2026-12-16):**
- `.env` added with all 6 values (`VITE_SHEETDB_URL`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`). File is git-ignored.
- `.env.example` cleaned: stray `[TEMPLATE]` line removed.
- Google Sheet was empty, so SheetDB rejected writes with 400. First-row headers are now set: `firstName`, `lastName`, `email`, `phone`, `message`, `date`.
- EmailJS initially failed with "The template ID not found" (400); after the correct template ID was set in `.env`, direct EmailJS API returned 200 OK.
- Browser test of the form: submit showed the "Message Received!" success dialog, the row was saved to Google Sheets, email was sent, no console errors. Form cleared and 30s cooldown started as expected.
- Test rows were deleted after verification; the sheet contains only headers.
- Console missing-env warnings are gone; Footer LinkedIn/GitHub links now render from env.

**Remaining (2026-12-17):** The user confirmed all six keys are set in Vercel **Production**. Vercel **Preview** still needs them. A real live submission was tested on the current live site on 2026-12-17: the "Message Received!" dialog showed, the row was saved in SheetDB (1 row, then deleted with `{"deleted":1}`), and the test row count is now 0. The success dialog only shows when both SheetDB and EmailJS succeed, so EmailJS returned success; the email inbox itself was not checked. One other row in the sheet (Ayush Admin) was left untouched.

---

### BUG-03 — RESOLVED — README / report references are stale

**Where:** `README.md`

**What happened:** README links and numbers did not match the code. It linked to a missing issue report file, called B-3 open with the old GitHub-profile-root wording, listed the wrong AOS desktop duration, kept old 5-project numbers, and its `.env` status did not match the workspace at review time. Section 1a of this report also kept the old 5-project counts.

**Resolution (verified 2026-12-17):**
- `README.md` links only to report files that exist: `report/bug.md` and `report/checklist.md`.
- The remediation section records B-3 / BUG-01 as closed with the real repo URLs, and AOS duration as 200 ms desktop / 150 ms mobile in both places.
- Project counts in README and in section 1a of this report now match the 3 projects in `projectdata.js`.
- The `.env` and social-link notes match the current workspace (BUG-02 closed).
- BUG-01 and BUG-03 are marked resolved in this report and in `report/checklist.md`.

---

### BUG-04 — RESOLVED — "View All" labels show total count instead of remaining items; Certifications toggle lacks `aria-expanded`

**Where:** `src/components/sections/Projects.jsx`, `src/components/sections/Certifications.jsx`, `src/config/projectdata.js`, `src/config/certificationsdata.js`

**What happens (confirmed on the live site 2026-12-17):**
- Certifications: 3 cards are visible first, but the button shows the total count (5). It uses `CERTIFICATIONS.length` instead of remaining items.
- Projects (old live build with more than 3 projects): the button showed the total count instead of remaining items. Local `projectdata.js` now has 3 projects, so the Projects toggle is not rendered until there are more than 3.
- Projects "Show Less / View All" button sets `aria-expanded`; Certifications button does not (`aria-expanded=null`).

**Expected:** Either label the total intentionally (e.g. "View All Projects") or show remaining count. Add `aria-expanded={showAll}` to the Certifications toggle for consistency.

**Resolution (verified 2026-12-17):**
- The user chose the remaining-count label. `Projects.jsx` and `Certifications.jsx` now pass the hidden count (`total - visible`) to `viewAllLabel`.
- The Certifications toggle has `aria-expanded={showAll}` and `type='button'`.
- `src/components/sections/Certifications.test.jsx` checks the remaining-count label and `aria-expanded`. `src/test/projects-view-all.test.jsx` checks the Projects remaining-count label. Both tests failed before the fix and pass now.

---

### BUG-05 — RESOLVED — Soft 404: unknown paths return HTTP 200 and use the home page title

**Where:** `vercel.json`, `src/App.jsx` (`public/_redirects`, `public/404.html`, and `.nojekyll` were removed on 2026-12-16; the site is Vercel-only now)

**What happens:**
- Unknown paths (tested `/does-not-exist` locally and on the live site on 2026-12-17) render the client-side NotFound page correctly.
- On Vercel, the SPA rewrite (`/(.*)` → `/index.html` with 200) serves `index.html` for unknown paths. So the status is **200**, and the static 404 page was never served (it was removed on 2026-12-16).
- The document title stays **"Ayush Gupta | Web Developer"** on the NotFound screen (confirmed on the live site).

**Impact:** Search engines see a soft 404 / duplicate homepage. Users still see the 404 UI.

**Suggested fix:** Set `<title>` for NotFound (or add a small effect in `NotFound.jsx`), and if hard 404 status matters, add a serverless 404 or avoid rewriting unknown paths. Otherwise document this as accepted SPA behavior.

**Resolution (verified 2026-12-17):**
- The user chose a hard 404. The catch-all rewrite to `/index.html` was removed from `vercel.json`, so unknown paths now get Vercel's HTTP 404.
- A root `404.html` loads the app and is added as a Vite build entry (`vite.config.js`). Vercel serves `dist/404.html` with status 404, and the app renders the `NotFound` UI. `dist/404.html` is emitted by `npm run build`.
- `NotFound.jsx` sets the page title to `Page not found | Ayush Gupta` and restores the previous title on unmount. `NotFound.test.jsx` checks both.
- `src/test/vercel-config.test.js` fails if a rewrite to `/index.html` comes back.
- The live HTTP 404 status is not checked yet; it waits for the next deploy (BUG-07).

---

### BUG-06 — RESOLVED — Contact submit error does not clear while the user edits the form

**Where:** `src/components/sections/Contact.jsx` (`handleChange`)

**What happens:**
- `handleChange` only clears `errors[name]` for the edited field.
- After a submit error (`errors.submit`, e.g. "Something went wrong" or "Contact form is not configured"), the error stays visible while the user edits fields. It clears only on the next submit attempt.
- Not a blocker; UX-only.

**Suggested fix:** Clear `submit` error on field change, e.g. `setErrors((prev) => ({ ...prev, [name]: '', submit: '' }))`.

**Resolution (verified 2026-12-17):** `handleChange` in `Contact.jsx` now clears the edited field error and the `submit` error. `Contact.test.jsx` has a test that types in a field after a submit failure and checks the submit error is gone. The test failed before the fix and passes now.

---

### BUG-07 — High — Local `main` is ahead of `origin/main`; live serves the old build

**Where:** git state, Vercel deployment

**What happens:**
- `git status -sb` shows `main...origin/main [ahead 2]`.
- Unpushed commits: `49b95bf` (project details update: 3 projects, new Resume.pdf, removed project4/project5) and `dce272f` (mobile design update).
- Live HTML loads `assets/index-D_F-XdMu.js`; the local production build (`npm run build`) emits `assets/index-uKNfviHY.js`.
- So `https://www.aayushguptadev.in/` is still showing the old site content (old projects, old resume, old footer).

**Expected:** Live site must match the reviewed local `main`.

**Suggested fix:** Fix BUG-01 and BUG-03 first, then `git push origin main`. Vercel deploys automatically from `main`. After deploy, compare the live bundle hash with `dist/index.html` and test the live site.

---

### BUG-08 — RESOLVED — `.env.example` still starts with `[TEMPLATE]`

**Where:** `.env.example` line 1

**What happens:**
- The file still has `[TEMPLATE]` as the first line. This is not a valid dotenv comment, so anyone who copies `.env.example` to `.env` gets an extra unknown key.
- BUG-02's resolution says this line was removed, but it is still present.

**Expected:** First line is `# [TEMPLATE]` or is removed.

**Suggested fix:** Delete the `[TEMPLATE]` line.

**Resolution (verified 2026-12-17):** `.env.example` starts with the comment `# Copy this file to .env and fill in your own values.`. No bare `[TEMPLATE]` line remains, and the file is still tracked by git.

---

## 3. Verified Working (No Issue Found)

- Dark/light theme toggle, meta `theme-color` update, and persistence after reload.
- Navbar links update URL hash without page jump; active section tracking works.
- Cold load of `/#contact` scrolls to Contact with correct navbar offset (top = 40px).
- Mobile menu open/close: scroll lock, `inert` on `<main>` and footer, `aria-expanded`, focus trap, Escape close.
- Mobile menu link closes sheet, restores scroll, scrolls to section.
- Modals: About, Resume, Project, Certificate, Coming Soon, Contact success.
- Nested dialogs (Project modal → Live Demo → Coming Soon): Escape closes only the top dialog, scroll lock stays active until the last dialog closes, focus returns to the trigger.
- Certificate modal ArrowLeft/ArrowRight navigation works.
- Lazy sections load without blank content; no console JS errors.
- No horizontal overflow at 1440×900 and 390×844.
- No horizontal overflow on the live site at 1280×900, 390×844, 360×800, 320×568, and 768×1024 (2026-12-17).
- Live desktop: all sections, navbar scroll, theme toggle, project filter, Project/Certificate/Resume modals, Resume PDF download, back-to-top button, and 0 console errors (2026-12-17).
- Live mobile: hamburger menu open/close/navigate, theme toggle, section stacking, certificate modal fit, testimonial dots, contact form layout, footer layout, and 0 console errors (2026-12-17).
- No broken images.
- Contact form end-to-end (after `.env` fix): success dialog, SheetDB row saved, EmailJS email sent, form reset, cooldown, no console errors.
- `overflow`/scroll-to-top button appears after scrolling and disappears near top (code path checked; button present at bottom scroll).

---

## 4. Not Verified

- ~~Real contact form submission to SheetDB / EmailJS~~ — now verified locally (see Checks Run and BUG-02).
- ~~Production deployment headers/rewrite behavior on actual Vercel hosting~~ — verified on https://www.aayushguptadev.in/ on 2026-12-16 (SPA rewrite, security headers, asset cache).
- Production environment variables on Vercel: a real live form submission is still untested. On 2026-12-17 the live form rendered correctly with no "not configured" message and no console warnings, but no test data was sent.
- Real touch swipe gesture on the Testimonials carousel (only dot clicks were tested on mobile).
- Real screen reader testing (ARIA/inert behavior checked via DOM and automated tests only).
- Visual review covers the checked viewports only (desktop top view; mobile screenshots of Hero, menu, Projects, Contact, footer, Certifications, Testimonials); no full-page pixel review of every section at every breakpoint.

---

## 5. Priority Order

**P0 — Blockers (fix before going live)**
1. **BUG-07** (High) — user asked to wait: do not commit or push yet. When approved, commit, push `main` to `origin`, and verify the live bundle hash matches `dist/index.html`. After deploy, check that an unknown path returns HTTP 404 with the 404 title.

**P1 — Before or right after deploy**
2. **BUG-02 follow-up** — Production keys are set and the live submit test passed on 2026-12-17. Add the six keys to Vercel Preview.

**Resolved:** BUG-01, BUG-02, BUG-03, BUG-04, BUG-05, BUG-06, BUG-08.
