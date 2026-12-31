# AGENTS.md — GS Connect Labs Website (Homepage V1)

Guidance for engineering agents working in this repository.

## Project Context
- **Repository:** `https://github.com/gsconnectlabs/gs-connect-labs`
- **Production branch:** `master` (deployed to Vercel at `https://gsconnectlabs.com`, with `https://www.gsconnectlabs.com` redirecting `308` to apex; `https://gs-connect-labs.vercel.app` retained as `noindex` platform URL). **Do not push directly to `master` without explicit user approval.**
- **Active working branch:** `feature/homepage-v1` (PR #1 merged to `master` at `3fb44802fda7539e16aad1af808a6070c20b4d03`; docs-only updates committed here to avoid unnecessary production redeployments).
- **Production deployment:** `dpl_B8pSsDTg2BrcLSfzQ7qoCERTPAXe` (`READY`, `target: production`, commit `3fb44802fda7539e16aad1af808a6070c20b4d03`).
- **Scope:** Homepage V1 launched to production. Do not build full secondary pages, backends, authentication, payment flows, or databases until the next phase is approved.

## Stack & Commands
- React 18.3, Vite 5.3, Tailwind CSS 3.4, Framer Motion 11.3, Lucide React 0.417 (JavaScript / JSX).
- `npm run dev` — start local Vite dev server (`http://localhost:5173`).
- `npm run build` — build client bundle to `dist/` and run `scripts/prerender.mjs` (React `renderToString` prerendering of `/` into `dist/index.html`, zero extra deps).
- `npm run preview` — serve the built bundle locally.
- Note: ESLint and TypeScript are not currently configured in this repository.
- SEO & Hosting notes:
  - Canonical origin configured as `https://gsconnectlabs.com` (`index.html`, `public/robots.txt`, `public/sitemap.xml`, JSON-LD).
  - `vercel.json` emits `X-Robots-Tag: noindex, nofollow` on `*.vercel.app` hosts only (verified absent on `https://gsconnectlabs.com/` and present on `https://gs-connect-labs.vercel.app/`).
  - Web3Forms form (`src/components/homepage/ContactForm.jsx`) uses `VITE_WEB3FORMS_ACCESS_KEY` (bound to `projects@gsconnectlabs.com`). Configured under Vercel **`preview` and `production`** (encrypted, outside Git). Live Preview delivery confirmed in Spacemail on 2026-12-28; production test enquiry submitted on 2026-12-31 awaits final inbox receipt confirmation / full HTTP response check. Shows an honest preview notice and error guard if unset.

## Brand Identity & Assets
- Company: **GS CONNECT LABS**
- Tagline: `"Your Ideas. Our Engineering. Built for What's Next."`
- Positioning: Software Engineering & Digital Solutions.
- Contact: official Spacemail alias directory (`guru@gsconnectlabs.com` is the primary administrative mailbox; all 7 aliases remain active under it):
  - **Displayed publicly on Homepage V1 (`#contact` and 3-column footer):**
    - `contact@gsconnectlabs.com` — General Enquiries
    - `projects@gsconnectlabs.com` — Project Enquiries (also prefilled by service `Explore Service` links)
    - `support@gsconnectlabs.com` — Customer Support (also linked in the Products support note)
  - **Active internal / non-homepage aliases (retained in `EMAILS`, not displayed on the public homepage):**
    - `sales@gsconnectlabs.com` — Business development & partnerships
    - `info@gsconnectlabs.com` — General company information
    - `careers@gsconnectlabs.com` — Recruitment enquiries
    - `billing@gsconnectlabs.com` — Invoices & billing enquiries
- Contact form note: legacy `src/components/Contact.jsx` preserves the Web3Forms integration using `VITE_WEB3FORMS_ACCESS_KEY` (honest missing-key error handling, no false success). It is not mounted on Homepage V1; configure `VITE_WEB3FORMS_ACCESS_KEY` in `.env` and Vercel Environment Variables before enabling the dedicated Contact page, and update its fallback email from `guru@gsconnectlabs.com` to `contact@gsconnectlabs.com` during Phase 2 cutover.
- SVG Brand Assets (`public/brand/`):
  - `gs-logo-primary-light.svg` — horizontal logo for light backgrounds
  - `gs-logo-primary-dark.svg` — horizontal logo for dark backgrounds
  - `gs-mark-light.svg` — compact GS symbol for light backgrounds
  - `gs-mark-dark.svg` — compact GS symbol for dark backgrounds
- Favicons (`public/`):
  - `favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`
- Corporate Palette (`corp.*` in `tailwind.config.js`):
  - Deep Midnight Navy `#101D32` (`corp-navy`)
  - Slate Blue `#253B56` (`corp-slate`)
  - Refined Blue `#2463B8` (`corp-blue`)
  - Muted Teal `#2B8C91` (`corp-teal`)
  - Warm Off-White `#F7F8FA` (`corp-canvas`)
  - White `#FFFFFF` (`corp-surface`)
  - Dark Charcoal `#202A36` (`corp-ink`)
  - Muted Text `#667085` (`corp-muted`)
- Typography: `Manrope` (headings/wordmark) + `Inter` (body/UI).

## Architecture
- `src/data/homepageContent.js` — centralized copy and structured data for Homepage V1.
- `src/components/homepage/` — active V1 homepage sections (`Navbar`, `Hero`, `HeroVisual`, `Introduction`, `ServicesPreview`, `ProductMockup`, `FeaturedProducts`, `WhyUs`, `FinalCta`, `Footer`).
- `src/components/homepage/ui/` — shared primitives (`BrandLogo` + `GSMark`, `Reveal`, `SectionHeading`).
- `src/components/*.jsx` — retained legacy production components from `master` (kept intact so zero production code is deleted during the prototype phase).

## Strict Rules
- Never invent testimonials, certifications, years-of-experience claims, client counts, success rates, product download links, or unverified social media URLs.
- Keep product stage labels accurate:
  - QuickVault: `Released`
  - Illam Naalkaati: `Development / MVP`
  - UPI QR Pay: `Testing`
  - CareGuru: `Development`
- Do not use invalid Tailwind opacity shorthands (like `/92` without brackets); test scrolled header contrast in both dark hero and white scrolled states.
- Preserve `<MotionConfig reducedMotion="user">`, skip link, keyboard focus rings, and `Escape`-to-close mobile drawer.
