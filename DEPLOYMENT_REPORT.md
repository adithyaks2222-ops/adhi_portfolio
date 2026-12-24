# Deployment Report — GitHub Pages (`adhi_portfolio`)

## 1. GitHub Pages Configuration

- **Repository:** `adithyaks2222-ops/adhi_portfolio`
- **Target URL:** `https://adithyaks2222-ops.github.io/adhi_portfolio/`
- **Vite Base Path ([vite.config.ts](file:///c:/Users/adith/PROJECTS/official-portfolio-new/vite.config.ts)):** `base: '/adhi_portfolio/'`
- **Client Routing ([src/App.tsx](file:///c:/Users/adith/PROJECTS/official-portfolio-new/src/App.tsx) & [public/404.html](file:///c:/Users/adith/PROJECTS/official-portfolio-new/public/404.html)):**
  - Uses `HashRouter` so all routes (`#/`, `#/work`, `#/work/:slug`, `#/services`, `#/about`, `#/lab`, `#/writing`, `#/contact`, etc.) work without server-side rewrites.
  - `public/404.html` redirects any direct non-hash path under `/adhi_portfolio/...` to `/adhi_portfolio/#/...` so refreshes and direct links do not return 404 errors.
- **GitHub Actions Workflow ([.github/workflows/deploy.yml](file:///c:/Users/adith/PROJECTS/official-portfolio-new/.github/workflows/deploy.yml)):**
  - Runs `npm ci`, `npm run build`, uploads `./dist` via `actions/upload-pages-artifact@v3`, and deploys via `actions/deploy-pages@v4`.

## 2. Build & Local Verification Results

- **`npm run build` (`tsc -b && vite build`):** Passed with `0` errors and `0` CSS warnings.
  - `dist/index.html` (`4.03 kB`) references `/adhi_portfolio/assets/index-DvAFUHdf.js` (`591.01 kB`) and `/adhi_portfolio/assets/index-C5NBP9Fg.css` (`29.88 kB`), plus `./shell.css` and `./favicon.svg`.
- **Preview Server Asset Check (`vite preview` on `/adhi_portfolio/`):** Verified HTTP `200` for:
  - `/adhi_portfolio/`
  - `/adhi_portfolio/shell.css`
  - `/adhi_portfolio/favicon.svg`
  - `/adhi_portfolio/404.html`
  - `/adhi_portfolio/assets/index-C5NBP9Fg.css`
  - `/adhi_portfolio/assets/index-DvAFUHdf.js`
  - `/adhi_portfolio/lab/codeburner.svg`

## 3. Unverified / Pending User Action

- **Post-Refactor Chrome Visual Check:** Chrome remote debugging (`mcp_chrome_devtools_list_pages`) timed out waiting for browser approval, so the restructured CSS split and `FadeContent` animations were not visually re-inspected in Chrome after the final edit.
- **Live GitHub Pages Deployment:** Changes were not pushed or deployed (per instruction: *"Do not deploy or push changes without my permission"*). Earlier inspection of `https://adithyaks2222-ops.github.io/adhi_portfolio/` showed GitHub Pages was still serving the raw `main` branch root (`404` on `/src/main.tsx` and `./shell.css`).
- **Required Steps to Publish:**
  1. Commit and push the updated repository to `main`.
  2. In GitHub: **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
  3. Confirm the **Deploy Portfolio to GitHub Pages** workflow succeeds, then verify `https://adithyaks2222-ops.github.io/adhi_portfolio/` in DevTools.
