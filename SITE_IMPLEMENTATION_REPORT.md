# Complete Site Implementation Report — Adithya K. S. Official Portfolio

This document is a complete technical blueprint of the **Adithya K. S. Official Portfolio** (`c:\Users\adith\PROJECTS\official portfolio`). It documents every package, design token, CSS rule, component, section, animation, shader, data schema, and route implemented in the codebase.

---

## 1. Project Overview & Identity

- **Owner:** Adithya K. S. (`adithyaks2222@gmail.com`)
- **Positioning:** `Software Development | Artificial Intelligence | Cybersecurity | Technology`
- **Education:** Integrated Master of Computer Applications (IMCA), 2024–2029 (Year 2, MGU affiliated) at De Paul Institute of Science and Technology (DiST), Angamaly, Kerala, India
- **Leadership:** President — Rotaract Club of De Paul Institute of Science and Technology (2026–2027)
- **Visual Design Specification:** High-fidelity recreation of `https://wild-hours-611915.framer.app/`
- **Verified Data Sources:** Existing portfolio (`https://adithyaks2222-ops.github.io/portfolio/`) and all 12 public GitHub repositories (`https://github.com/adithyaks2222-ops`), audited in [PERSONAL_DATA_AUDIT.md](file:///c:/Users/adith/PROJECTS/official%20portfolio/PERSONAL_DATA_AUDIT.md).

---

## 2. Technology Stack & Dependencies

Defined in [package.json](file:///c:/Users/adith/PROJECTS/official%20portfolio/package.json):
- **UI Framework:** `react` (`^19.0.0`), `react-dom` (`^19.0.0`)
- **Routing:** `react-router-dom` (`^7.2.0`)
- **Animations:** `gsap` (`^3.12.7`, including `ScrollTrigger`)
- **WebGL2 / Shaders:** `ogl` (used by `FlexCarousel.jsx`)
- **Icons:** `lucide-react` (`^0.475.0`)
- **Build & Tooling:** `vite` (`^6.1.0`), `@vitejs/plugin-react` (`^4.3.4`), `typescript` (`~5.7.2` with `allowJs: true`, `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`)
- **Fonts ([index.html](file:///c:/Users/adith/PROJECTS/official%20portfolio/index.html)):**
  - Display: `'Bricolage Grotesque'` (weights `400`, `500`, `600`, `700`)
  - Body/UI: `'Geist'` (weights `400`, `500`, `600`)
  - Monospace: `'JetBrains Mono'` (weights `400`, `500`, `700`)

---

## 3. Complete File Architecture

### Root & Config
- [index.html](file:///c:/Users/adith/PROJECTS/official%20portfolio/index.html) — Document metadata, Google Fonts, `#root` mount
- [vite.config.ts](file:///c:/Users/adith/PROJECTS/official%20portfolio/vite.config.ts) — Vite React plugin config
- [tsconfig.json](file:///c:/Users/adith/PROJECTS/official%20portfolio/tsconfig.json) — Strict TS + `allowJs: true` for React Bits `.jsx` components
- [REFERENCE_ANALYSIS.md](file:///c:/Users/adith/PROJECTS/official%20portfolio/REFERENCE_ANALYSIS.md) — Reference site inspection
- [PERSONAL_DATA_AUDIT.md](file:///c:/Users/adith/PROJECTS/official%20portfolio/PERSONAL_DATA_AUDIT.md) — Source verification audit
- [QUALITY_REPORT.md](file:///c:/Users/adith/PROJECTS/official%20portfolio/QUALITY_REPORT.md) — Browser QA summary

### Public Assets (`public/`)
- `public/favicon.svg` — Custom `A` + lime cursor monogram
- `public/lab/` — `codeburner.svg`, `phisheye.svg`, `starkforge.svg`, `tagger.svg`, `gridverse.svg`, `jarvx.svg` (800×600 WebGL2 textures for `FlexCarousel`), and `wordmark-fill.svg` (1600×500 texture for `MaskedHeading`)

### Stylesheets (`src/styles/`)
1. [tokens.css](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/styles/tokens.css) — CSS custom properties:
   - Colors: `--bg: #0b0c0e`, `--well: #060708`, `--plate: #14161a`, `--fg: #f1f2ec`, `--muted: #9197a0`, `--lime: #c6ff3d`, `--violet: #8b7bff`, `--border-solid: #25272c`, `--line-14`, `--line-22`, `--line-08`, `--ghost-bg`
   - Layout: `--container-max: 1324.8px`, `--pad-x: 56px` (`32px` at `<=1024px`, `20px` at `<=768px`), `--pad-y: 129.6px` (`96px` / `68px`), `--header-h: 88px` (`68px` mobile)
   - Radii: `--radius-card: 14px`, `--radius-media: 9px`, `--radius-chip: 7px`, `--radius-btn: 14px`, `--radius-btn-sm: 12px`
   - Easing: `--ease-out-expo: cubic-bezier(0.16, 0.84, 0.24, 1)`, `--ease-btn: cubic-bezier(0.2, 0.8, 0.2, 1)`
2. [global.css](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/styles/global.css) — Reset, hidden right-edge scrollbar (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`), `.sh-wrap`, `.sh-pad`, `.sh-well`, `.sh-lime`, `.sh-plate`, fluid headings (`.sh-h1`, `.sh-h2`, `.sh-h3`), `.sh-chip`, `.sh-pill-lime`, `.sh-btn-primary`, `.sh-btn-ghost`, `.sh-btn-sm`, `.sh-link-arrow`, keyframe animations (`sh-pulse`, `sh-blink`, `shmk-slide`, `shl-fill`), and `prefers-reduced-motion` overrides.
3. [sections.css](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/styles/sections.css) — Layout and responsive rules for Header, Mobile Drawer, Hero, Marquee, WorkDeck, About, Numbers, Stack, Services, Experience, Lab scroll-track/sticky, Credentials editor, Writing, FAQ, StartProject, and Footer.
4. [pages.css](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/styles/pages.css) — Internal page hero, breadcrumbs, category filter bar, 2/3-column grids, case study metadata plate, and Loader overlay.

---

## 4. Global Shell, Overlays & Interactive Components (`src/components/`)

1. **[Crosshair.jsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/Crosshair.jsx) (+ `Crosshair.d.ts`):**
   - Mounted globally in [App.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/App.tsx) (`position: fixed`, `inset: 0`, `z-index: 10000`, `pointer-events: none`, `mix-blend-mode: difference`).
   - Props: `color="#ffffff"`, `targetEffect="lock"`, `thickness={1}`, `opacity={0.85}`, `smoothing={0.35}`, `showCoordinates`, `lineStyle="dotted"`, `blendMode="difference"`, `gap={10}`, `fade={0.75}`.
   - Draws dotted crosshair lines with edge fade, coordinate tags, click ripple pulses, and animated corner brackets + dimension readout (`W × H`) locked onto `a, button, [data-crosshair-target]`. Respects `prefers-reduced-motion`.
2. **[Loader.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/Loader.tsx):**
   - Fullscreen `#060708` splash with `Adithya K.S. // init` and `shl-fill` progress bar that fades out after `700ms`.
3. **[Header.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/Header.tsx):**
   - Fixed `88px` (`68px` mobile) bar with `is-scrolled` backdrop blur after `24px` scroll.
   - Brand wordmark + blinking `#c6ff3d` cursor block (`sh-blink`), 5 numbered links (`01 Work`..`05 Writing`), pulsing availability dot, `Get in touch` button.
   - Mobile (`<=900px`): `Menu` button opens full-screen `.sh-drawer` with dedicated `Close navigation menu` (`X`) button, `Escape` key handler, and links to all core + secondary routes.
4. **[Footer.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/Footer.tsx):**
   - `#060708` background, 4 link columns (`// Site`, `// About`, `// More`, `// Elsewhere`), live `Asia/Kolkata` IST clock, and full-width **`<MaskedHeading />`** wordmark (`Adithya K.S.`).
5. **[MaskedHeading.jsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/MaskedHeading.jsx) (+ `MaskedHeading.css`, `MaskedHeading.d.ts`):**
   - Uses SVG `<clipPath>` per-glyph positioning + GSAP reveal (`fade` on `view`), pointer parallax (`72`), idle drift (`56`), radial spotlight (`180px`), `#84cc16` tint, and SVG glyph outline over `/lab/wordmark-fill.svg`.
6. **[FlexCarousel.jsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/FlexCarousel.jsx) (+ `FlexCarousel.css`, `FlexCarousel.d.ts`):**
   - WebGL2 (`ogl`) two-pass renderer: renders cards into an offscreen `RenderTarget` with SDF rounded corners, then applies a superellipse liquid glass lens fragment shader (`lensFragment`) with chromatic dispersion (`12` taps), squeeze, pointer drag inertia, focus-on-click zoom, keyboard arrows, and `targetIndex` external spring navigation.
7. **[StartProject.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/StartProject.tsx):**
   - 3-step interactive selector (`01 What are we working on?`, `02 Context or engagement`, `03 Your name or organization`) updating a live `brief.ts` TypeScript code preview and passing query parameters to `/contact`.
8. **[ProjectVisual.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/ProjectVisual.tsx) & [SectionHeader.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/components/SectionHeader.tsx):**
   - Bespoke dark-mode SVG schematics for project cards, desk illustration, and hero fallback.

---

## 5. Homepage Sections (`src/sections/`, Top-to-Bottom Order)

1. **`HeroSection.tsx` (`.shh`):**
   - `min-height: 100vh`, subtle `64px` grid background.
   - GSAP entrance (`y: 26`, `opacity: 0`, `stagger: 0.08`, `power3.out`, `clearProps`).
   - Portrait (`adithya.png` with `ProjectVisual` fallback), `View source` / `Hide source` TypeScript overlay toggle, floating `.shh-cursor-pill` (auto-cleared on scroll), git commit card, and `12 / 2029 / 05` metrics.
2. **`MarqueeSection.tsx` (`.shmk`):**
   - Continuous CSS `shmk-slide` (`28s linear infinite`) marquee of 8 areas of interest + `Kerala, India · Asia/Kolkata` metadata.
3. **`WorkDeckSection.tsx` (`.shwk`):**
   - Sticky stacked deck (`position: sticky; top: 104px`, `01 of 05`..`05 of 05`) for **CAPX**, **PhishEye**, **JARVX**, **StarkForge**, **CodeBurner**.
   - GSAP `ScrollTrigger` card entrance (`y: 36`, `opacity: 0`, `clearProps`), `#8b7bff` strikethrough metric shifts, tech chips, and `Open case ->` links.
4. **`AboutSection.tsx` (`.shab`):**
   - Editorial statement `h2` + desk schematic + 4-column `Now` strip.
5. **`NumbersSection.tsx` (`.sh-lime.shbn`):**
   - Full-bleed `#c6ff3d` band with `Facts, not adjectives.` pill, 4 radial SVG gauges (`12`, `08`, `05`, `2029`) with GSAP `ScrollTrigger` stagger, and `#060708` bottom strip.
6. **`StackSection.tsx` (`.shst`):**
   - 16-key interactive keyboard across 4 groups (`Used in Projects`, `Web & Data`, `Coursework`, `Security & Tools`) + live inspector panel with proficiency bar.
7. **`ServicesSection.tsx` (`.shsv`):**
   - 4-row expandable accordion (`Software development`, `Defensive security exploration`, `Full-stack & web applications`, `AI & workflow prototyping`).
8. **`ExperienceSection.tsx` (`.shlg`):**
   - Vertical `#c6ff3d` git-branch timeline (`HEAD -> main` IMCA 2024–2029, `leadership` Rotaract President 2026–2027, `security-tools`, `web-ai`) with GSAP `ScrollTrigger` slide-in.
9. **`LabSection.tsx` (`.shlb-scroll-track`):**
   - `min-height: 220vh` scroll track + `position: sticky; top: 40px` inner stage.
   - Starts at card #1 (`CodeBurner`) and maps vertical scroll progress `0..1` to `FlexCarousel` `targetIndex` (`0..5`), with `captureWheel={false}` so vertical scrolling passes through to lower sections.
10. **`ReviewsSection.tsx` (`.shrv`):**
    - Code-editor frame (`credentials/verified.md`) listing all 5 verified certifications (`HackerRank C#`, `Cisco Networking Basics`, `IBM Getting Started with Generative AI`, `HackerRank SQL`, `IBM Craft Precise Prompts for AI Models`) with `Verify ↗` links for HackerRank.
11. **`WritingSection.tsx` (`.shwr`):**
    - Featured build note card + earlier notes list.
12. **`FaqSection.tsx` (`.shfq`):**
    - Sticky left intro + 6-item interactive accordion.
13. **`StartProject.tsx` (`.shct`):**
    - Interactive `brief.ts` builder.

---

## 6. Data Modules (`src/data/`) & Pages (`src/pages/`)

- **Data Modules:** `profile.ts`, `projects.ts` (8 verified GitHub projects), `stack.ts` (16 interactive keys + 4-tier full stack), `services.ts` (4 capability areas), `lab.ts` (6 lab builds), `writing.ts` (4 build notes), `faq.ts` (6 Q&As).
- **Routes in [App.tsx](file:///c:/Users/adith/PROJECTS/official%20portfolio/src/App.tsx):**
  - `/` (`HomePage`), `/work` (`WorkPage` with category filter tabs), `/work/:slug` (`WorkDetailPage` with GitHub & Live Demo links), `/services`, `/services/:slug`, `/about`, `/lab`, `/lab/:slug`, `/writing`, `/writing/:slug`, `/contact` (`ContactPage` pre-filled from `brief.ts` query params), `/resume` (`ResumePage`), `/stack` (`StackPage`), `/faq`, `/now`, `/uses`, `/process`, `/reviews`, `/privacy`, `/terms`, `/cookies`.

---

## 7. Scripts & Commands

- `npm run dev` — Start Vite development server (`http://127.0.0.1:5173/`)
- `npm run build` — Run TypeScript typecheck (`tsc -b`) and Vite production bundle (`dist/`)
- `npm run preview` — Preview production bundle locally
