<div align="center">

# 🚀 Ayush Gupta | Portfolio

**Web Developer — Crafting Digital Experiences**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer-13-0055FF?style=flat&logo=framer&logoColor=white)](https://www.framer.com/motion)

[![Live Demo](https://img.shields.io/badge/Live_Demo-🚀-22C55E?style=for-the-badge)](https://www.aayushguptadev.in/)
[![Report Bug](https://img.shields.io/badge/Report_Bug-🐛-EF4444?style=for-the-badge)](https://github.com/aayushguptadev11/aayushguptadev/issues)
[![Request Feature](https://img.shields.io/badge/Request_Feature-💡-F59E0B?style=for-the-badge)](https://github.com/aayushguptadev11/aayushguptadev/issues)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Performance](#-performance)
- [Author](#-author)
- [License](#-license)

---

## 📌 About

A modern, responsive portfolio website built with **React** and **Tailwind CSS**. Features smooth animations, dark/light mode, contact form with email integration, and a clean, professional design.

**Live URL:** [https://www.aayushguptadev.in/](https://www.aayushguptadev.in/)

**Vercel URL:** [https://aayushguptadev.vercel.app/](https://aayushguptadev.vercel.app/)

**GitHub repo:** [aayushguptadev11/aayushguptadev](https://github.com/aayushguptadev11/aayushguptadev) — Vercel deploys from the `main` branch on every push. Remaining production tasks are tracked in [Pending deployment work](#-pending-deployment-work).

---

## 📸 Screenshots

<details>
<summary><b>🖥️ Desktop View</b></summary>

<table>
<tr>
<td align="center">
<b>🌙 Dark Mode</b><br/>
<img src="src/assets/screenshots/desktop/hero_dark.webp" alt="Desktop Dark Mode" width="600" />
</td>
<td align="center">
<b>☀️ Light Mode</b><br/>
<img src="src/assets/screenshots/desktop/hero_light.webp" alt="Desktop Light Mode" width="600" />
</td>
</tr>
</table>

</details>

<details>
<summary><b>📱 Mobile View</b></summary>

<table>
<tr>
<td align="center">
<b>☀️ Light Mode</b><br/>
<img src="src/assets/screenshots/mobile/hero_light.webp" alt="Mobile Light Mode" width="200" />
</td>
<td align="center">
<b>🌙 Dark Mode</b><br/>
<img src="src/assets/screenshots/mobile/hero_dark.webp" alt="Mobile Dark Mode" width="200" />
</td>
</tr>
</table>

</details>

---

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 19 |
| **Styling** | Tailwind CSS 4 |
| **Build Tool** | Vite 8 |
| **Animations** | Framer Motion 13 |
| **Icons** | Lucide React, React Icons |
| **Scroll Animations** | AOS (Animate On Scroll) |
| **Email Service** | EmailJS |
| **Form Backend** | SheetDB (Google Sheets) |
| **Package Manager** | npm |

---

## ✨ Features

- 🌙 **Dark / Light Mode** — Toggle between themes with smooth transitions
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** — Framer Motion + AOS scroll animations
- 🎯 **Custom Cursor** — Glowing cursor effect on desktop
- 📊 **Skill Bars** — Visual proficiency indicators
- 🗂 **Project Filtering** — Filter by Full Stack, Frontend, Backend
- 📧 **Contact Form** — Sends email via EmailJS + saves to Google Sheets, with per-channel failure feedback
- 🔒 **Coming Soon Modal** — For upcoming project demos
- 📄 **Resume Preview & Download** — WebP preview in the modal + direct PDF download (`ayush_gupta_resume.pdf`)
- ⬆️ **Scroll Progress Bar** — Visual progress indicator
- 🎨 **Particle Background** — Canvas-based animated particles
- 💬 **Testimonials Carousel** — Auto-rotating with touch swipe support
- 🏆 **Education Timeline** — Animated timeline with alternating cards
- 📜 **Certifications Gallery** — Modal view with navigation

> **Project links:** "Code" opens each project's public GitHub repo (`HG-Blogs`, `Sift`, `Star-Test-System`); "Demo" shows the Coming Soon modal for unreleased demos.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/aayushguptadev11/aayushguptadev.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run the Vitest test suite |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── certificates/     # Certificate images
│   ├── icons/            # Skill & social icons
│   ├── images/           # Section images (hero, about, contact)
│   ├── resume/           # ayush_gupta_preview.webp (modal preview) + ayush_gupta_resume.pdf (download, text-based A4, ATS-readable)
│   ├── projects/         # Project screenshots
│   ├── screenshots/      # README screenshots
│   └── testimonials/     # Testimonial avatars
├── components/
│   ├── sections/         # About, Hero, Skills, Experience, Projects, Testimonials, Certifications, Contact
│   ├── layout/           # Navbar, Footer, SectionPlaceholder (lazy-load shell)
│   ├── modals/           # AboutModal, ComingSoonModal, ProjectModal, ResumeModal
│   ├── feedback/         # ErrorBoundary, NotFound
│   └── ui/               # Counter, CustomCursor, ImageWithSkeleton, Particles, TypingText
├── config/               # Component-wise site data (one file per section)
│   ├── profile.js        # SITE_META, PROFILE
│   ├── navigation.js     # NAV_LINKS, NAV_CONTENT, SOCIAL_LINKS, HERO_SOCIAL_ICONS
│   ├── herodata.js       # HERO_CONTENT, SERVICES
│   ├── skilldata.js      # SKILLS, SKILLS_SECTION
│   ├── projectdata.js    # PROJECTS, PROJECTS_SECTION, PROJECT_MODAL_TEXTS
│   ├── aboutdata.js      # ABOUT_SECTION, ABOUT_MODAL_DATA, ABOUT_MODAL_TEXTS, STATS
│   ├── educationdata.js  # EDUCATION, EXPERIENCE_SECTION
│   ├── testimonialsdata.js # TESTIMONIALS, TESTIMONIALS_SECTION
│   ├── certificationsdata.js # CERTIFICATIONS, CERTIFICATIONS_SECTION
│   ├── contactdata.js    # CONTACT_PAGE
│   ├── footerdata.js     # FOOTER_CONTENT
│   ├── typingwords.js    # TYPING_WORDS
│   ├── modals.js         # RESUME_MODAL_TEXTS, COMING_SOON_TEXTS
│   ├── errors.js         # NOT_FOUND, ERROR_FALLBACK
│   └── index.js          # Re-exports all config modules
├── hooks/
│   └── useModal.js       # Scroll lock + modal a11y (focus trap, Escape, restore)
├── utils/                # hashScroll, motion helpers, navbarVisibility
├── test/                 # Cross-cutting Vitest suites (site meta, AOS, social links, certificates)
├── App.jsx               # Main app (below-the-fold sections are code-split)
├── index.css             # Global styles
└── main.jsx              # Entry point
```

Component tests live next to their components (`*.test.jsx`); the `src/test/` folder holds the cross-cutting suites.

Root files worth knowing:

| Path | Purpose |
|------|---------|
| `vercel.json` | Vercel config: real 404 for unknown paths, security headers + CSP (X-Frame-Options, HSTS, nosniff), immutable cache for `/assets/*` |
| `404.html` | Vite entry served by Vercel with HTTP 404 for unknown paths; boots the app to show the `NotFound` screen |
| `public/robots.txt`, `public/sitemap.xml` | Crawler rules and sitemap for `https://www.aayushguptadev.in/` |
| `docs/Graphics.txt` | Asset naming and exact-size spec (source of truth for image paths) |
| `docs/Structure.txt` | Full project folder snapshot (from before the `docs/` move) |
| `.env.example` | Template for the six `VITE_*` environment variables |
| `report/` | Pending work report + checklist (`bug.md`, `checklist.md`) |

## 🧪 Code review & remediation

- `report/checklist.md` — open tasks only, grouped by priority, with files and done-when checks.
- `report/bug.md` — open issues only, with details and evidence (P2-10, asset naming + favicon cleanup pending deploy).

### Remediation status (updated 2026-12-29)

- **B-1 — certificate images:** closed. The five owner-supplied scans are in place, resized to 1600×900 WebP (206–265 KB each — under the 300 KB target) and verified (every scan reads Ayush Gupta, no distortion, all five modals open and close). `certificationsdata.js` titles/issuers/dates now match the scans (Starverse Academy); `src/test/certificate-metadata.test.js` fails if the labels drift.
- **B-2 — contact form:** local `.env` has all six `VITE_*` values (2026-12-08) and the validation/error paths are tested. Production keys are set in Vercel and a real live submit passed on 2026-12-17 (success dialog, SheetDB row saved and deleted, EmailJS returned success). Preview keys are still missing (see Pending deployment work).
- **B-2a — social links:** closed. Hero and Footer render the `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL` values from `.env` with no empty `href`; `src/test/social-links.test.jsx` fails if a link is hard-coded or the env is blank.
- **B-3 — project Code links:** closed (2026-12-17). Each project links to its own public GitHub repo (`HG-Blogs`, `Sift`, `Star-Test-System`), and the button is hidden when a project has no repo URL. `src/test/project-links.test.jsx` and `src/test/project-code-guard.test.jsx` guard both cases.
- **B-4 — section dead space:** fixed. Only the hero reserves `100svh`, and only from `sm` up (the mobile hero sizes to its content); every other section sizes to content. Page height at 1920×1080 9211 → 7448 px, empty space around sections 240–461 → 160 px.
- **B-5 — AOS blank content after a jump:** fixed. 200 ms desktop / 150 ms mobile, offset 0, entrance delays capped at 150 ms. A hard jump to y=1500 is fully visible in 525 ms (was 1607 ms), mobile in 335 ms, Testimonials in 533 ms.
- **B-6 — back-to-top “not visible”:** verified as not reproducible at 1920×1080 and 390×844 (hidden at scrollY ≤ 300, visible at 1500, top of the hit stack). No code change.
- **Resume preview & download (2026-12-28):** `ResumeModal` now shows the `ayush_gupta_preview.webp` image instead of a PDF `<iframe>`. The Download button still serves `ayush_gupta_resume.pdf` (filename set by the `download` attribute); `AboutModal` uses the same PDF. Verified in headed Chrome at 1280×720, 768×1024, 405×720 in dark and light mode: preview loads, no horizontal overflow, download saves `ayush_gupta_resume.pdf` with a matching MD5. Full suite: 44 files, 111 tests. These changes are local only (not pushed).
- **Reference check (2026-12-29):** `docs/Graphics.txt` has 40 entries; all 40 paths exist (unlisted: `src/assets/resume/ayush_gupta_resume.pdf`, not a graphic). Size mismatch fixed: `public/og_image.webp` is 1440×810, so `docs/Graphics.txt` and the `og:image` width/height meta in `index.html` now say 1440×810 (was 1200×593). All `src/` asset imports and `index.html` / `404.html` / `site.webmanifest` references resolve. `Graphics.txt` and `Structure.txt` now live in `docs/`, so doc paths use `docs/Graphics.txt`. `docs/Structure.txt` is a snapshot from before the move (still lists both files at root and no `docs/` folder). Checks: `npm run lint` exit 0, `npm run build` exit 0, `npm test` 44 files, 111 tests pass. All changes are local only (not committed).
- **Asset naming + favicon cleanup (2026-12-28):** files renamed per `docs/Graphics.txt` (`certificates_1..5.webp`, `project_1..3.webp`, `person_1..6.webp`, `og_image.webp`, `apple-touch-icon.png`) and all references updated in `index.html`, `404.html`, `src/`, and tests. `public/favicon.svg` is removed; the site uses `favicon.ico` plus the 16/32 PNG icons. `public/site.webmanifest` now has `name`, `short_name`, and `theme_color`. `Graphics.txt` is updated (total 40 files; `favicon.ico` spec lists 16/32/48 px, matching the file). Pre-deploy verification (2026-12-28): 40/40 `Graphics.txt` paths exist and sizes match; `npx eslint .` exit 0; `npm run build` exit 0; `npm test` 44 files, 111 tests pass; preview `public/` URLs all return 200 with the right content type; browser at 1280×720, 768×1024, 405×720 shows 8 sections, 23 images loaded, 0 overflow, all modals work, 404 page shows, mobile menu opens, and 0 console errors. These changes are local only (not pushed).
- **2026-12-21 status (BUG-01…BUG-10):** BUG-01 … BUG-09 are resolved and removed from `report/`. BUG-07 (push + live deploy) was verified on 2026-12-21: live serves the current bundle and unknown paths return HTTP 404. Open work is listed in `report/checklist.md` and `report/bug.md`.

## ⏳ Pending deployment work

> **Note:** The website is live at **https://www.aayushguptadev.in/** on **Vercel**, deployed from **GitHub** (`aayushguptadev11/aayushguptadev`, branch `main`). The custom domain uses GoDaddy DNS: `www` CNAME to Vercel (`97b1d17a58cfe35c.vercel-dns-017.com`), apex `A` record `216.198.79.1` redirecting to `www`. GitHub Pages has been removed.

Remaining items (pending only — details in `report/checklist.md`):

- [ ] **P2 — Asset naming + favicon cleanup + `docs/` move:** done locally (2026-12-29, reference check passed). Pending: commit and push (with user approval), wait for the Vercel deploy, and verify on live that all `public/` files return 200 and `favicon.ico` shows in the tab.
- [ ] **P2 — BUG-10 — Resume PDF and preview image content:** the preview image and the PDF show an old email (`aayushgupta1234@gmail.com`), old experience text, and "Merit Tracker System"; both will be regenerated from the current site data later. The modal preview (`ayush_gupta_preview.webp`) and download (`ayush_gupta_resume.pdf`) wiring is deployed and verified on live (2026-12-28).
- [ ] **P2-10 — Contact proxy:** the form still calls SheetDB and EmailJS directly from the browser. Move both behind a serverless function (Vercel Function) before promoting the form widely.

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```env
# ─── SheetDB (Google Sheets) ──────────────────────
VITE_SHEETDB_URL=https://sheetdb.io/api/v1/YOUR_ID

# ─── EmailJS ──────────────────────────────────────
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# ─── Social Links ─────────────────────────────────
VITE_GITHUB_URL=https://github.com/YOUR_USERNAME
VITE_LINKEDIN_URL=https://linkedin.com/in/YOUR_PROFILE
```

> ⚠️ Never commit `.env` file. It's already in `.gitignore`.

---

## 🚢 Deployment

The project is deployed on **Vercel** at **https://aayushguptadev.vercel.app/** with the custom domain **https://www.aayushguptadev.in/**. The Vercel project is connected to the GitHub repo [aayushguptadev11/aayushguptadev](https://github.com/aayushguptadev11/aayushguptadev), so every push to `main` deploys automatically. Vercel reads its settings from `vercel.json`; no dashboard rewrite or header rules are needed. GitHub Pages is no longer used.

### Required build settings

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 18.x or newer |
| Environment variables | all six `VITE_*` values below, in **Production** and **Preview** |

`VITE_SHEETDB_URL`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`

Without the SheetDB and EmailJS keys the contact form shows “Contact form is not configured”. Env vars are baked in at build time, so set them **before** the first deploy and redeploy after any change.

### Vercel (GitHub connected)

```bash
# One-time: link this folder to the Vercel project
npm i -g vercel
vercel link

# Optional manual deploy (pushes to main deploy automatically)
vercel --prod
```

What `vercel.json` adds on Vercel:
- No SPA rewrite: unknown paths return HTTP 404 and Vercel serves `dist/404.html`, which boots the app and shows the `NotFound` screen. The site has only one page (`/`); sections use hash links.
- Security headers: `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and a `Content-Security-Policy` that allows Google Fonts, SheetDB, and EmailJS.
- `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`.

### Custom domain (GoDaddy → Vercel)

Current DNS setup in GoDaddy:

| Type | Name | Value |
|------|------|-------|
| `CNAME` | `www` | `97b1d17a58cfe35c.vercel-dns-017.com` (target shown by Vercel) |
| `A` | `@` | `216.198.79.1` |

- `https://www.aayushguptadev.in/` is the primary domain and matches the canonical URL in `index.html`.
- `aayushguptadev.in` and `http://` requests return `308` and redirect to `https://www.aayushguptadev.in/`.
- After a DNS change, resubmit `sitemap.xml` in Google Search Console.

**Important:** Add the environment variables in the Vercel project settings for both Production and Preview, then redeploy.

---

## ⚡ Performance

| Metric | Measured |
|--------|----------|
| **Build Time** | ~1–3 s (local Vite 8) |
| **JS Bundle** | ~406 KB initial (137 KB gzipped) |
| **CSS Bundle** | ~81 KB (13 KB gzipped) |
| **Lighthouse** | 90+ target — re-run after the next deploy |

**Optimizations:**
- Lazy loading for images
- Code splitting with Vite
- Efficient canvas-based particles (48 desktop / 24 mobile)
- `requestAnimationFrame` for cursor
- AOS with `once: true` — animations play once (200 ms desktop / 150 ms mobile, delays capped at 150 ms so a jump does not land on blank content)
- Only the hero reserves `100svh`, and only from `sm` up; the mobile hero and all other sections size to their content, so tall screens do not get large empty bands between sections

---

## 💼 Experience

- **Web Developer — ExpertsofDeals** (Current) — building and improving web applications across frontend and backend, with responsive interfaces and API integration.
- **Full Stack Development Intern — Unified Mentor** (3-month virtual internship) — hands-on project work across frontend, backend logic, APIs, and databases.

---

## 👩‍💻 Author

**Ayush Gupta** — Web Developer

- 🔗 [GitHub](https://github.com/aayushguptadev11)
- 💼 [LinkedIn](https://www.linkedin.com/in/aayushguptadev/)
- 📧 aayushguptadev@zohomail.in

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by Ayush Gupta**

*If you found this helpful, give it a ⭐*

</div>
