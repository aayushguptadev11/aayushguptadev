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
<img src="src/assets/screenshots/desktop-dark.webp" alt="Desktop Dark Mode" width="600" />
</td>
<td align="center">
<b>☀️ Light Mode</b><br/>
<img src="src/assets/screenshots/desktop-light.webp" alt="Desktop Light Mode" width="600" />
</td>
</tr>
</table>

</details>

<details>
<summary><b>📱 Mobile View</b></summary>

<table>
<tr>
<td align="center">
<b>🌙 Dark Mode</b><br/>
<img src="src/assets/screenshots/mobile-dark.webp" alt="Mobile Dark Mode" width="200" />
</td>
<td align="center">
<b>☀️ Light Mode</b><br/>
<img src="src/assets/screenshots/mobile-light.webp" alt="Mobile Light Mode" width="200" />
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
- 📄 **Resume Download** — Direct PDF download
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
│   ├── pdf/              # Resume.pdf — text-based A4 (selectable, ATS-readable)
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
| `.env.example` | Template for the six `VITE_*` environment variables |
| `report/` | Verification reports + prioritized remediation checklist (`bug.md`, `checklist.md`, `mobile-test/` QA screenshots) |

## 🧪 Code review & remediation

- `report/checklist.md` — every finding mapped to P0–P2 phases with files, fixes, and done-when checks.
- `report/bug.md` — verification report of the current build plus the issues found (BUG-01…BUG-10).

### Remediation status (updated 2026-12-18)

- **B-1 — certificate images:** closed. The five owner-supplied scans are in place, resized to 1600×900 WebP (206–265 KB each — under the 300 KB target) and verified (every scan reads Ayush Gupta, no distortion, all five modals open and close). `certificationsdata.js` titles/issuers/dates now match the scans (Starverse Academy); `src/test/certificate-metadata.test.js` fails if the labels drift.
- **B-2 — contact form:** local `.env` has all six `VITE_*` values (2026-12-08) and the validation/error paths are tested. Production keys are set in Vercel and a real live submit passed on 2026-12-17 (success dialog, SheetDB row saved and deleted, EmailJS returned success). Preview keys are still missing (see P0-06 above).
- **B-2a — social links:** closed. Hero and Footer render the `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL` values from `.env` with no empty `href`; `src/test/social-links.test.jsx` fails if a link is hard-coded or the env is blank.
- **B-3 — project Code links:** closed (2026-12-17). Each project links to its own public GitHub repo (`HG-Blogs`, `Sift`, `Star-Test-System`), and the button is hidden when a project has no repo URL. `src/test/project-links.test.jsx` and `src/test/project-code-guard.test.jsx` guard both cases.
- **B-4 — section dead space:** fixed. Only the hero reserves `100svh`, and only from `sm` up (the mobile hero sizes to its content); every other section sizes to content. Page height at 1920×1080 9211 → 7448 px, empty space around sections 240–461 → 160 px.
- **B-5 — AOS blank content after a jump:** fixed. 200 ms desktop / 150 ms mobile, offset 0, entrance delays capped at 150 ms. A hard jump to y=1500 is fully visible in 525 ms (was 1607 ms), mobile in 335 ms, Testimonials in 533 ms.
- **B-6 — back-to-top “not visible”:** verified as not reproducible at 1920×1080 and 390×844 (hidden at scrollY ≤ 300, visible at 1500, top of the hit stack). No code change.
- **2026-12-17 audit (BUG-01…BUG-08):** BUG-01, BUG-02, BUG-03, BUG-04, BUG-05, BUG-06 and BUG-08 are fixed locally. BUG-07 (commit and push) is on hold per user request; live still serves the old build and does not have the hard 404 yet.
- **2026-12-18 mobile QA (BUG-09, BUG-10):** headed Chrome on iPhone 14 (390×844) in dark and light mode. All features passed except the two new issues: **BUG-09** (Open, Medium) — the hero SCROLL indicator overlaps and blocks the center of the "Contact Me" button on tall phones (390×844 and 430×932); **BUG-10** (Open, Low) — the Resume PDF has an old email, old experience text and a project no longer on the site. Screenshots are in `report/mobile-test/screenshots/`.

## ⏳ Pending deployment work

> **Note:** The website is live at **https://www.aayushguptadev.in/** on **Vercel**, deployed from **GitHub** (`aayushguptadev11/aayushguptadev`, branch `main`). The custom domain uses GoDaddy DNS: `www` CNAME to Vercel (`97b1d17a58cfe35c.vercel-dns-017.com`), apex `A` record `216.198.79.1` redirecting to `www`. GitHub Pages has been removed.

Remaining items:

- [x] **P0-04 — Canonical URL / SEO:** `index.html` (`og:url` + canonical), `src/config/`, `public/sitemap.xml`, and `public/robots.txt` use the final domain `https://www.aayushguptadev.in/`. DNS is live; resubmit the sitemap in Google Search Console.
- [ ] **P0 — BUG-07 — Push local `main`:** commit and push the ready local fixes (on hold per user request). Live still serves the old build and does not have the hard 404 yet. After deploy, verify the bundle hash, HTTP 404, and sections.
- [ ] **P1 — BUG-09 — Mobile hero SCROLL overlap:** the SCROLL indicator overlaps the "Contact Me" button by 32px at 390×844 and 430×932. Add mobile bottom padding or hide the hint below `sm`.
- [ ] **P1 — P0-06 / BUG-02 follow-up — Contact form credentials:** all six `VITE_*` keys are set in Vercel **Production** (confirmed 2026-12-17) and a real live submit passed on 2026-12-17 (success dialog, SheetDB row saved and then deleted). The six keys are still missing in Vercel **Preview**. Without them the form shows “Contact form is not configured”.
- [ ] **P2 — BUG-10 — Resume PDF content:** the Resume PDF shows an old email (`aayushgupta1234@gmail.com`), old experience text, and "Merit Tracker System"; regenerate it from the current site data.
- [ ] **P2-10 — Contact proxy:** the form still calls SheetDB and EmailJS directly from the browser. Move both behind a serverless function (Vercel Function) before promoting the form widely.

### Deferred — to be picked up later

These are intentionally postponed; the README only records them so they are not forgotten.

1. **Contact form end-to-end test** — passed on the current live site on 2026-12-17 (success dialog, SheetDB row saved and deleted, EmailJS returned success). Vercel Preview keys are still missing (see P0-06 above). The validation and error-handling paths are tested.

Project “Code” links (B-3 / BUG-01) are fixed: each of the 3 projects links to its own public GitHub repo. B-1, B-2a, B-3, B-4 and B-5 are closed (2026-12-08 and 2026-12-17; measurements above). Resolved bugs through 2026-12-18: BUG-01, BUG-02 (local), BUG-03, BUG-04, BUG-05 (local code), BUG-06 and BUG-08. Open: BUG-07 (push), BUG-09 (mobile hero), BUG-02 Preview keys, BUG-10 (Resume PDF).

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
