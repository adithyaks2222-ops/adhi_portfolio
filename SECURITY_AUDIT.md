# Security Audit & Hardening Report — Adithya K. S. Portfolio

**Project:** `c:\Users\adith\PROJECTS\official portfolio` (Static React + Vite + TypeScript SPA)  
**Audit Scope:** Source code (`src/`), static assets (`public/`), configuration (`index.html`, `vite.config.ts`, `tsconfig.json`, `package.json`), dependency tree (`npm audit`), Git working tree/index, and production build output (`dist/`).

---

## 1. Executive Summary

- **Exposed Secrets / Credentials Found:** `0`
- **Known Dependency Vulnerabilities (`npm audit`):** `0` across `126` total packages (`13` prod, `114` dev, `53` optional)
- **Git Commit History:** No commits exist yet on branch `master`, so no secrets have been pushed or committed to Git history.
- **Key Hardening Applied:** Added `.gitignore`, `.env.example`, explicit `build.sourcemap: false` in `vite.config.ts`, Content Security Policy (CSP) and Referrer-Policy in `index.html`, hosting security headers (`public/_headers`, `vercel.json`), explicit `rel="noopener noreferrer"` on external links, and input `maxLength` bounds on forms.

---

## 2. Findings & Classifications

### HIGH
1. **Missing `.gitignore` & Staged Build/Dependency Directories in Git Index**
   - **Observation:** `git status -s` showed `node_modules/`, `dist/`, and `tsconfig.tsbuildinfo` staged (`A`) in the Git index because no `.gitignore` existed. Future `.env` files would also have been untracked/unprotected.
   - **Status:** **Partially Mitigated / Action Required Before Commit.** Created [`.gitignore`](file:///c:/Users/adith/PROJECTS/official%20portfolio/.gitignore) excluding `node_modules/`, `dist/`, `.env`, `.env.*`, `*.tsbuildinfo`, and logs. Attempting `git rm -r --cached` inside the sandbox failed with `Unable to create '.git/index.lock': Permission denied`.
   - **Action Required:** Before your first `git commit`, run locally:
     ```bash
     git rm -r --cached node_modules dist tsconfig.tsbuildinfo
     ```

### MEDIUM
2. **Missing Production Security Headers & Content Security Policy (CSP)**
   - **Observation:** `index.html` and the project root had no CSP, `Referrer-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, or `Strict-Transport-Security` configuration.
   - **Status:** **Resolved.** Added safe CSP and `Referrer-Policy` `<meta>` tags in [index.html](file:///c:/Users/adith/PROJECTS/official%20portfolio/index.html) (allowing `'self'`, Google Fonts, GSAP/inline styles, `data:`/`blob:` WebGL2/SVG textures, and `https://adithyaks2222-ops.github.io` for `adithya.png`), plus [public/_headers](file:///c:/Users/adith/PROJECTS/official%20portfolio/public/_headers) (for Cloudflare Pages / Netlify) and [vercel.json](file:///c:/Users/adith/PROJECTS/official%20portfolio/vercel.json) (adding `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and `Strict-Transport-Security`).
   - **Note:** If deploying to GitHub Pages, HTTP response headers are controlled by GitHub; the `<meta>` CSP and `Referrer-Policy` in `index.html` still apply.

3. **Explicit Source Map & Environment Hygiene**
   - **Observation:** `vite.config.ts` did not explicitly lock `build.sourcemap: false`, and no `.env.example` existed.
   - **Status:** **Resolved.** Updated [vite.config.ts](file:///c:/Users/adith/PROJECTS/official%20portfolio/vite.config.ts) with `build: { sourcemap: false }` and created [`.env.example`](file:///c:/Users/adith/PROJECTS/official%20portfolio/.env.example) documenting that private keys must never be placed in `VITE_*` variables.

### LOW
4. **External Link `rel` Attribute Hardening**
   - **Observation:** External `target="_blank"` links used `rel="noreferrer"` without explicit `noopener`.
   - **Status:** **Resolved.** Updated external links in `Footer.tsx`, `ReviewsSection.tsx`, `WorkDetailPage.tsx`, `LabDetailPage.tsx`, and `ResumePage.tsx` to `rel="noopener noreferrer"`.

5. **Client-Side Form Input Bounds**
   - **Observation:** `ContactPage.tsx` and `StartProject.tsx` inputs lacked explicit `maxLength` bounds.
   - **Status:** **Resolved.** Added `maxLength` (`120` for name/sender, `254` for email, `2000` for message). Note: `ContactPage.tsx` drafts messages locally in browser state and uses `mailto:` (no backend API endpoint exists).

### INFORMATIONAL
6. **Unused Fallback Image URLs in `FlexCarousel.jsx`**
   - `FlexCarousel.jsx` retains `DEFAULT_ITEMS` referencing `https://images.unsplash.com/...` as component fallback data, though `LabSection.tsx` overrides `items` with local `/lab/*.svg` assets. These URLs are not fetched at runtime and are blocked from `img-src` by the strict CSP.
7. **Public Contact & Profile Information**
   - `adithyaks2222@gmail.com`, `github.com/adithyaks2222-ops`, `linkedin.com/in/adithya-k-s-03a20i06/`, and `adithya.png` are intentionally public portfolio details. No private phone numbers, internal paths, or unintended analytics/tracking scripts were found.

---

## 3. Secrets & Credentials Requiring Rotation

- **None identified.** No API keys, OAuth tokens, database strings, or private keys were found in source files, `dist/`, or Git history (no commits exist yet).

---

## 4. Verification Results

| Check | Command / Scope | Result |
| :--- | :--- | :--- |
| Dependency Audit | `npm audit --json` | **Pass** — `0` vulnerabilities (`126` packages) |
| Secret & Path Scan (Source) | `Select-String` across `src/`, `index.html`, `vite.config.ts`, `package.json` | **Pass** — `0` secrets, tokens, `VITE_` vars, or local paths |
| Hardened Production Build | `npm run build` (`tsc -b && vite build`) | **Pass** — `0` errors (`dist/` generated) |
| Build Output Scan (`dist/`) | File list & `Select-String` across `dist/` | **Pass** — `0` `.map` files, `0` `sourceMappingURL`, `0` secrets/local paths; `dist/_headers` present |
| Git Working Tree | `git status -s` | **Action Pending** — `.gitignore` added; run `git rm -r --cached node_modules dist tsconfig.tsbuildinfo` locally before committing |

*Disclaimer: This audit reflects static analysis, dependency advisory checks, and build inspection at the time of execution. No security scan guarantees immunity against future vulnerabilities or hosting-layer misconfigurations.*
