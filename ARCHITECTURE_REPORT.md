# Architecture Report

## 1. Overview

The portfolio has been cleaned up and restructured into a modular React + Vite architecture tailored for static hosting on GitHub Pages (`https://adithyaks2222-ops.github.io/adhi_portfolio/`), while preserving the original dark-theme visual identity, typography, interactive components, and animations.

## 2. Directory & File Organization

- **Stylesheets (`src/styles/`):** Split the monolithic `src/styles/app.css` into four focused stylesheets imported in [src/main.tsx](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/main.tsx):
  - [global.css](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/styles/global.css): Design tokens (`--bg: #0b0c0e`, `--well: #060708`, `--plate: #14161a`, `--fg: #f1f2ec`, `--muted: #9197a0`, `--lime: #c6ff3d`, `--violet: #8b7bff`), font families (`Bricolage Grotesque`, `Geist`, `JetBrains Mono`), reset, and focus styles.
  - [layout.css](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/styles/layout.css): `.sh-wrap`, `.sh-pad`, `.sh-sec-head`, fixed header, mobile drawer, and footer layouts.
  - [components.css](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/styles/components.css): Typography helpers, chips, buttons, Hero, Marquee, WorkDeck, About, Numbers, Stack keyboard, Services, Experience git log, Lab, Reviews code editor, Writing, FAQ, Contact, and internal subpages.
  - [animations.css](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/styles/animations.css): Keyframes (`sh-pulse`, `sh-blink`, `shmk-slide`, `shl-fill`) and `prefers-reduced-motion` rules.
- **Components (`src/components/`):** Preserved `Header.tsx`, `Footer.tsx`, `Common.tsx`, `Crosshair.jsx`, `FlexCarousel.jsx`, `MaskedHeading.jsx`, `ProjectVisual.tsx`, `StartProject.tsx`, and integrated React Bits `FadeContent.jsx` (+ `FadeContent.d.ts`).
- **Sections (`src/sections/`):** Preserved all 12 home sections (`HeroSection`, `MarqueeSection`, `WorkDeckSection`, `AboutSection`, `NumbersSection`, `StackSection`, `ServicesSection`, `ExperienceSection`, `LabSection`, `ReviewsSection`, `WritingSection`, `FaqSection`).
- **Scroll & Interaction Fixes:**
  - Removed `overscroll-behavior: contain` in [FlexCarousel.css](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/components/FlexCarousel.css), switched `FlexCarousel.jsx` `wheel` listener to passive when `captureWheel={false}`, and removed `min-height: 135vh` / `position: sticky` from `.shlb-section` / `.shlb-sticky` so vertical scrolling never stalls over `#lab` cards.
  - Wrapped home sections in `<FadeContent>` in [HomePage.tsx](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/pages/HomePage.tsx), using `effect="fade"` on sticky/WebGL sections (`WorkDeckSection`, `LabSection`, `FaqSection`) to avoid `transform`/`filter` interference with `position: sticky`.
- **Obsolete Files Removed:** Deleted `vercel.json`, `public/_headers`, and `.env.example` (unused outside Vercel/Netlify).

## 3. Preserved Features & Dependencies

All runtime dependencies in [package.json](file:///c:/Users/adith/PROJECTS/official-portfolio-new/package.json) are actively used:
- `react`, `react-dom`, `react-router-dom` (UI & `HashRouter` client routing)
- `gsap` (`ScrollTrigger`, `FadeContent`, timeline, number counters, work deck)
- `ogl` (WebGL2 liquid card shader in `FlexCarousel`)
- `lucide-react` (UI icons)
