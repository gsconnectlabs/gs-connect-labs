# ROADMAP.md — GS Connect Labs Website Rebuild

## Phase 1: Homepage V1 Prototype (Current — `feature/homepage-v1`)
- [x] Inspect existing repository, stack, components, and deployment setup.
- [x] Establish isolated `feature/homepage-v1` branch via git worktree.
- [x] Implement brand design tokens, typography, and alternating light/dark layout system.
- [x] Implement all 8 Homepage V1 sections (Navigation, Hero + Architecture Blueprint, Introduction, Services Preview, Featured Products, Why GS Connect Labs, Final CTA, Footer).
- [x] Ensure full responsive behavior (360px → 1920px), keyboard accessibility, and reduced-motion support.
- [x] Create `AGENTS.md`, `DECISIONS.md`, `ROADMAP.md`, and `CHANGELOG.md`.
- [ ] User visual review and design sign-off on Homepage V1.

## Phase 2: SEO, Prerendering, Performance & Contact Form (`feature/homepage-v1`)
- [x] Inspect Vercel project (`gs-connect-labs`) and live `gsconnectlabs.com` DNS state.
- [x] Add build-time React `renderToString` prerendering (`scripts/prerender.mjs`, `src/entry-server.jsx`, `hydrateRoot`).
- [x] Add `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml`, canonical URL, full OG/Twitter meta, and factual JSON-LD.
- [x] Optimise hero artwork with responsive WebP variants (`768w`, `1280w`, `1344w`) + preload.
- [x] Add `vercel.json` security headers, cache headers, and preview-only `X-Robots-Tag: noindex`.
- [x] Implement corporate `ContactForm.jsx` wired to `VITE_WEB3FORMS_ACCESS_KEY` (honest missing-key guard).
- [x] User generates Web3Forms key bound to `projects@gsconnectlabs.com`, adds to Vercel **Preview** env vars, and verifies live email delivery (confirmed in Spacemail, 2026-12-28).
- [ ] Phase 4 (requires approval): Add `VITE_WEB3FORMS_ACCESS_KEY` to Vercel **Production** env vars.
- [ ] Phase 4 (requires approval): Merge `feature/homepage-v1` → `master` via Pull Request and deploy to Production.
- [ ] Phase 4 (requires approval): Attach `gsconnectlabs.com` in Vercel & add `A` (`@`) + `CNAME` (`www`) records in Spaceship DNS (preserving Spacemail MX/TXT).
- [ ] Post-cutover: Verify HTTPS on `https://gsconnectlabs.com/` and submit `sitemap.xml` to Google Search Console & Bing Webmaster Tools.

## Phase 3: Full Website Pages (Post-Approval)
- [ ] Dedicated Services pages (Mobile, Web, Contact Center Engineering, Micro-SaaS, AI Agents, Voice & Chatbots).
- [ ] Dedicated Products hub and individual pages for QuickVault, Illam Naalkaati, UPI QR Pay, and CareGuru (with verified screenshots and real store/release links as they launch).
- [ ] About page outlining studio approach, engineering principles, and engagement process.
- [ ] Contact page with validated inquiry form (deciding between existing Web3Forms integration or a serverless email endpoint).
- [ ] Legal pages (Privacy Policy, Terms) as needed for published products.

## Phase 3: Tooling, SEO & Engineering Hardening
- [ ] Add ESLint + Prettier configuration and optional TypeScript migration.
- [ ] Add Open Graph social preview image asset (`public/og-image.png`) and canonical URL / `sitemap.xml` / `robots.txt`.
- [ ] Replace illustrative product CSS previews with verified real screenshots once ready.
- [ ] Configure automated Lighthouse / accessibility CI checks and Vercel preview deployments.
- [ ] Remove retired legacy components (`src/components/*.jsx`) after approved cutover to V2.

## Phase 4: Production Cutover (Requires Explicit Approval)
- [ ] Merge approved branch to `master` via Pull Request.
- [ ] Verify production build, custom headers, and environment variables in Vercel.
- [ ] Confirm live deployment at `https://gs-connect-labs.vercel.app`.
