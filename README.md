# Adithya K. S. — Official Portfolio

Personal software engineering, AI, and cybersecurity portfolio built with **React**, **HTML5**, **CSS3**, **GSAP**, **OGL**, and **Vite**, configured for **GitHub Pages** at `https://adithyaks2222-ops.github.io/adhi_portfolio/`.

## Tech Stack

- **UI:** React 19, React Router (`HashRouter`), Lucide React
- **Styling:** Modular CSS3 (`global.css`, `layout.css`, `components.css`, `animations.css`) + `public/shell.css`
- **Animation & WebGL:** GSAP (`ScrollTrigger`) + React Bits (`FadeContent`, `FlexCarousel`, `Crosshair`, `MaskedHeading`) + OGL
- **Build & Tooling:** Vite 6, TypeScript, Node.js / npm

## Project Structure

```text
official-portfolio-new/
├── .github/workflows/deploy.yml   # GitHub Actions build & Pages deployment
├── public/
│   ├── lab/                       # Lab project SVG artwork
│   ├── 404.html                   # SPA hash-route fallback for GitHub Pages
│   ├── favicon.svg                # Site icon
│   └── shell.css                  # Initial shell stylesheet
├── src/
│   ├── components/                # Shared UI, Crosshair, FlexCarousel, FadeContent, Header, Footer
│   ├── data/portfolio.ts          # Portfolio content, projects, timeline, lab items, FAQ
│   ├── pages/                     # HomePage, WorkPage, WorkDetailPage, ContactPage, SubPages
│   ├── sections/                  # Hero, Marquee, WorkDeck, About, Numbers, Stack, Services, Experience, Lab, Reviews, Writing, Faq
│   ├── styles/
│   │   ├── global.css             # CSS variables, reset, base document styles
│   │   ├── layout.css             # Containers, grids, header, mobile drawer, footer
│   │   ├── components.css         # Section & component styles
│   │   └── animations.css         # Keyframes & reduced-motion rules
│   ├── App.tsx                    # HashRouter & route definitions
│   └── main.tsx                   # Entry point & stylesheet imports
├── index.html                     # Main HTML5 document
├── package.json
└── vite.config.ts                 # Vite config with base: '/adhi_portfolio/'
```

## Development & Build

```bash
npm install
npm run dev       # Starts dev server at http://localhost:5173/adhi_portfolio/
npm run build     # Type-checks and builds production bundle into dist/
npm run preview   # Previews dist/ at http://localhost:4173/adhi_portfolio/
```

## GitHub Pages Deployment

1. In GitHub: **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
2. Push to `main` (or trigger **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
3. The site publishes to `https://adithyaks2222-ops.github.io/adhi_portfolio/`.
