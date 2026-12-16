<div align="center">

# 🚀 Ayush Gupta | Portfolio

**Web Developer — Crafting Digital Experiences**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer-13-0055FF?style=flat&logo=framer&logoColor=white)](https://www.framer.com/motion)

[![Live Demo](https://img.shields.io/badge/Live_Demo-🚀-22C55E?style=for-the-badge)](https://www.aayushguptadev.in/)
[![Report Bug](https://img.shields.io/badge/Report_Bug-🐛-EF4444?style=for-the-badge)](https://github.com/aayushguptadev11/portfolio/issues)
[![Request Feature](https://img.shields.io/badge/Request_Feature-💡-F59E0B?style=for-the-badge)](https://github.com/aayushguptadev11/portfolio/issues)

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

**Live URL:** not deployed yet — *GitHub + Vercel deployment behind a GoDaddy custom domain is pending. Domain, SEO, and production env tasks are tracked in [Pending deployment work](#-pending-deployment-work).*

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

> **Project links:** "Code" opens the GitHub profile until each repository is made public; "Demo" shows the Coming Soon modal for unreleased demos.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/aayushguptadev11/portfolio.git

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
│   ├── modals/           # AboutModal, ComingSoonModal, ProjectModal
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
├── test/                 # Cross-cutting Vitest suites (site meta, AOS, social links, certificates)
├── App.jsx               # Main app (below-the-fold sections are code-split)
├── index.css             # Global styles
└── main.jsx              # Entry point
```

Component tests live next to their components (`*.test.jsx`); the `src/test/` folder holds the cross-cutting suites.

Root files worth knowing:

| Path | Purpose |
|------|---------|
| `vercel.json` | SPA rewrite + security headers (X-Frame-Options, HSTS, asset caching) |
| `public/_redirects` | Same SPA fallback for Netlify / Cloudflare-style hosts |
| `.env.example` | Template for the six `VITE_*` environment variables |
| `report/` | Verification reports + prioritized remediation checklist |

## 🧪 Code review & remediation

- `report/checklist.md` — every finding mapped to P0–P3 phases with files, fixes, and done-when checks.
- `report/bug.md` — verification report of the current build plus the issues found (B-1…B-6).
- `report/issue.md` — browser measurements behind the B-4/B-5 checks.

### Remediation status (2026-12-08)

- **B-1 — certificate images:** closed. The five owner-supplied scans are in place, resized to 1600×900 WebP (206–265 KB each — under the 300 KB target) and verified (every scan reads Ayush Gupta, no distortion, all five modals open and close). `certificationsdata.js` titles/issuers/dates now match the scans (Starverse Academy); `src/test/certificate-metadata.test.js` fails if the labels drift.
- **B-2 — contact form:** local `.env` has all six `VITE_*` values (2026-12-08) and the validation/error paths are tested; still needs the same values in Vercel (Production + Preview) and a real end-to-end submission (see P0-06 above).
- **B-2a — social links:** closed. Hero and Footer render the `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL` values from `.env` with no empty `href`; `src/test/social-links.test.jsx` fails if a link is hard-coded or the env is blank.
- **B-3 — project Code links:** open; needs a public repo URL per project or approval to hide the button.
- **B-4 — section dead space:** fixed. Only the hero keeps `100svh`; every other section sizes to content. Page height at 1920×1080 9211 → 7448 px, empty space around sections 240–461 → 160 px.
- **B-5 — AOS blank content after a jump:** fixed. 300 ms desktop / 150 ms mobile, offset 0, entrance delays capped at 150 ms. A hard jump to y=1500 is fully visible in 525 ms (was 1607 ms), mobile in 335 ms, Testimonials in 533 ms.
- **B-6 — back-to-top “not visible”:** verified as not reproducible at 1920×1080 and 390×844 (hidden at scrollY ≤ 300, visible at 1500, top of the hit stack). No code change.

## ⏳ Pending deployment work

> **Note:** The website is **not live yet**. Everything that depends on the real deployment — the final domain, SEO files, and production environment variables — will be handled when the site goes live. Until then these items stay intentionally open; they are not runtime bugs on the current build.

The site will be redeployed on **GitHub + Vercel** behind a **GoDaddy-purchased custom domain**. Until DNS is live, these remain pending:

- [x] **P0-04 — Canonical URL / SEO:** `index.html` (`og:url` + canonical), `src/config/`, `public/sitemap.xml`, and `public/robots.txt` now use the final domain `https://www.aayushguptadev.in/`. Resubmit the sitemap in Google Search Console once DNS is live.
- [ ] **P0-06 — Contact form credentials:** set `VITE_SHEETDB_URL` and the three EmailJS keys in the deployed environment. Without them the form shows “Contact form is not configured” for every visitor.
- [ ] **P2-10 — Contact proxy:** the form still calls SheetDB and EmailJS directly from the browser. Move both behind a serverless function (Vercel Function) before promoting the form widely.

### Deferred — to be picked up later

These are intentionally postponed; the README only records them so they are not forgotten.

1. **Contact form end-to-end test** — local keys are configured, but a real submission can only be verified once `VITE_SHEETDB_URL` and the three EmailJS keys are set in the deployed environment (see P0-06 above). The validation and error-handling paths are tested; real submission will be verified after deployment.
2. **Remaining low-severity finding (B-3)** — project “Code” links still point at the GitHub profile root. B-1, B-2a, B-4 and B-5 were fixed on 2026-12-08 (measurements above).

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

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build & Deploy
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
npm run build
# Push dist/ to gh-pages branch
```

**Important:** Add environment variables in your hosting platform's dashboard.

---

## ⚡ Performance

| Metric | Measured |
|--------|----------|
| **Build Time** | ~1–3 s (local Vite 8) |
| **JS Bundle** | ~406 KB initial (137 KB gzipped) |
| **CSS Bundle** | ~81 KB (13 KB gzipped) |
| **Lighthouse** | 90+ target — re-run after recent fixes |

**Optimizations:**
- Lazy loading for images
- Code splitting with Vite
- Efficient canvas-based particles (48 desktop / 24 mobile)
- `requestAnimationFrame` for cursor
- AOS with `once: true` — animations play once (300 ms desktop / 150 ms mobile, delays capped at 150 ms so a jump does not land on blank content)
- Only the hero reserves `100svh`; the other sections size to their content, so tall screens do not get large empty bands between sections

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
