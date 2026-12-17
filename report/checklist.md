# Fix Checklist — `report/bug.md`

Use this file to track fixes. Details for every bug are in `report/bug.md`.
Mark a task only after its "Done when" check passes.

**Rules**
- Do not push `main` until all P0 tasks are `[x]`.
- After a push, Vercel deploys automatically. Check the live site after deploy.
- Run `npm run build`, `npm run lint`, and `npm test` before you mark the final task.

---

## P0 — Blockers (fix before going live)

### [x] BUG-01 — Hide dead "Code" buttons on project cards (High)
- **File:** `src/components/sections/Projects.jsx` (card actions, around the `<a href={project.github}>` link)
- **Fix:** Wrap the Code link in `{project.github && (...)}`. Match `src/components/modals/ProjectModal.jsx`.
- **Test:** In `src/test/project-links.test.jsx`, add a test that every rendered Code link has a non-empty `href`. No `<a>` without `href` may show the Code label.
- **Done when:**
  - `npm test -- src/test/project-links.test.jsx` passes.
  - Project card with `github: null` shows no Code button.
  - Project card with a real repo URL shows the Code button with that `href`.

### [ ] BUG-07 — Push the 2 local commits so live gets the current build (High)
- **Where:** git state (`main` is 2 commits ahead of `origin/main`: `49b95bf`, `dce272f`). Vercel deploys from `main`.
- **Fix:** Finish BUG-01 and BUG-03 first. Then run `git push origin main`.
- **Done when:**
  - `git status -sb` shows `main...origin/main` with no "ahead".
  - The JS bundle hash in live HTML matches `dist/index.html` after `npm run build`.
  - Live site shows 3 projects and the new `Resume.pdf`.
  - Live desktop and mobile load with 0 console errors.

---

## P1 — Fix before or right after deploy

### [x] BUG-03 — Fix stale README and report references (Medium)
- **File:** `README.md`
- **Fix:**
  - Remove links to `report/checklist.md` and `report/issue.md` if those files do not exist. (`report/checklist.md` now exists; `report/issue.md` does not.)
  - Remove the claim that Code links "still point at the GitHub profile root". The real issue is BUG-01.
  - Change AOS duration "300 ms desktop" to **200 ms desktop** in both places (section B-5 and Performance).
  - Change 5-project mentions to 3 projects (`projectdata.js` has 3).
  - Keep the B-2a / `.env` statements matched to reality.
- **Also:** In `report/bug.md` section 1a, change the 5-project lines ("All restores 5", "View All (5)") to 3 projects.
- **Done when:** No README link points to a missing file. No text says 5 projects or 300 ms AOS. Search with `grep -n "checklist.md\|issue.md\|300 ms\|5 projects\|View All (5)" README.md report/bug.md`.

### [ ] BUG-02 follow-up — Verify env vars on Vercel and test a live submit (partly done: Production set, live submit passed 2026-12-17; Preview keys still missing)
- **Where:** Vercel project settings (Production + Preview) and live contact form.
- **Fix:** Confirm all 6 `VITE_*` values exist on Vercel. Do one real submit on the live site.
- **Done when:**
  - Live form shows no "Contact form is not configured" message.
  - One real submit shows the success dialog, saves a row in SheetDB, and sends an EmailJS email.
  - Delete the test row from the Google Sheet after the check.

---

## P2 — Low (can wait)

### [x] BUG-04 — Fix "View All" count labels and Certifications `aria-expanded` (Low)
- **Files:** `src/components/sections/Projects.jsx`, `src/components/sections/Certifications.jsx`, `src/config/projectdata.js`, `src/config/certificationsdata.js`
- **Fix:** Show remaining count or drop the count from the label. Add `aria-expanded={showAll}` to the Certifications toggle.
- **Done when:** Labels match the visible/hidden count, and the Certifications toggle has `aria-expanded`. Tests pass.

### [x] BUG-05 — NotFound page title and hard 404 status (Low)
- **Files:** `src/components/feedback/NotFound.jsx`, `vercel.json`, `404.html`, `vite.config.js`
- **Fix:** Set a 404 title in `NotFound.jsx` (restore on unmount). Remove the catch-all rewrite from `vercel.json` so Vercel returns HTTP 404. Add `404.html` as a Vite entry so Vercel serves the app's NotFound UI with status 404.
- **Done when:** Unknown path shows a 404 title in the browser tab and returns HTTP 404 after deploy. Decision is written down.
- **Note (2026-12-17):** Code done locally and tests added. Live HTTP 404 check waits for the next deploy (BUG-07).

### [x] BUG-06 — Clear contact submit error on field edit (Low)
- **File:** `src/components/sections/Contact.jsx` (`handleChange`)
- **Fix:** `setErrors((prev) => ({ ...prev, [name]: '', submit: '' }))`.
- **Done when:** After a submit error, editing any field hides the submit error.

### [x] BUG-08 — Remove `[TEMPLATE]` line from `.env.example` (Low)
- **File:** `.env.example` line 1
- **Fix:** Delete the `[TEMPLATE]` line, or make it `# [TEMPLATE]`.
- **Done when:** `.env.example` has no bare `[TEMPLATE]` line, and `.env.example` is still tracked.

---

## Final check before marking live

- [ ] All P0 tasks are `[x]`.
- [ ] All P1 tasks are `[x]`.
- [ ] `npm run build` passes.
- [ ] `npm run lint` passes with 0 errors.
- [ ] `npm test` passes.
- [ ] `git push origin main` done and Vercel deploy is green.
- [ ] Live site checked: bundle hash matches, 0 console errors, 3 projects, Resume download works.
