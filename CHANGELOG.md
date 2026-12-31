# CHANGELOG.md

All notable changes to the GS Connect Labs website rebuild are documented in this file.

## [1.0.0] — Production Launch (`master` @ `3fb4480`, 2026-12-31)

### Official Website Production Launch — `https://gsconnectlabs.com`
- Extended encrypted Vercel env var `VITE_WEB3FORMS_ACCESS_KEY` to `["preview", "production"]` (value untouched and never exposed).
- Merged `feature/homepage-v1` (`59a8579`) → `master` via GitHub PR #1 (`--merge`, commit `3fb44802fda7539e16aad1af808a6070c20b4d03`).
- Verified Vercel Production deployment **`dpl_B8pSsDTg2BrcLSfzQ7qoCERTPAXe`** (`READY`, `target: production`).
- Attached `gsconnectlabs.com` (primary apex, verified) and `www.gsconnectlabs.com` (verified, `308` redirect to apex).
- Added 2 website records in Spaceship Advanced DNS (`A @` → `216.198.79.1`, `CNAME www` → `befadb8b855b8d10.vercel-dns-017.com`, `TTL: 30 min`); verified all 5 Spacemail records (`MX`, `_autodiscover._tcp SRV`, SPF `TXT`, DKIM `TXT`) and both `NS` records remain identical.
- Verified Let's Encrypt YE1 TLS certificates, HTTP→HTTPS (`308`), `www`→apex (`308`), security headers (`HSTS`, `nosniff`, `DENY`, `strict-origin-when-cross-origin`), `robots.txt`, `sitemap.xml`, `og-image.png`, canonical URL, valid JSON-LD, no `X-Robots-Tag: noindex` on prod, and `noindex, nofollow` retained on `gs-connect-labs.vercel.app`.
- Verified live headless Chrome QA across `1920`, `1440`, `1024`, `768`, `390`, `360` (zero console errors, zero mixed content, zero horizontal overflow, exact 3 public emails, no `"Preview mode:"` warning).
- Pending owner check: first live production Web3Forms test enquiry was submitted but client navigation interrupted after 5s (`net::ERR_ABORTED`); confirm arrival in `projects@gsconnectlabs.com` (Spacemail) or submit one clean test awaiting full HTTP response.

## [0.3.0-v1] — `feature/homepage-v1` (2026-12-28)

### Phase 3 — Vercel Preview & Live Web3Forms Verification
- Pushed `feature/homepage-v1` to GitHub and verified Vercel **Preview** deployments with live `X-Robots-Tag: noindex, nofollow`, security headers, WebP hero delivery, `robots.txt`, `sitemap.xml`, `og-image.png`, and prerendered HTML.
- Hardened `src/components/homepage/ContactForm.jsx` (`0755008`): enforced real `botcheck` honeypot checkbox blocking before submission and trimmed whitespace-only validation guards.
- Verified `VITE_WEB3FORMS_ACCESS_KEY` configured exclusively for Vercel **Preview** (`encrypted`, outside Git).
- Verified live end-to-end email delivery from Vercel Preview to the **Spacemail** inbox at `projects@gsconnectlabs.com` (confirmed by owner on 2026-12-28).
- Kept `master` (`609ab58`), Production deployment, custom domain, and Spaceship DNS completely untouched.

## [0.2.1-v1] — `feature/homepage-v1` (2026-12-27)

### Phase 2 — SEO, Prerendering, Performance & Web3Forms (Committed: `7666f5b`)
- Added build-time React `renderToString` prerendering (`src/entry-server.jsx`, `scripts/prerender.mjs`) and `hydrateRoot` support in `src/main.jsx`.
- Updated `Reveal.jsx` and `Hero.jsx` for immediate SSR/LCP visibility (`opacity: 1`) and responsive `<picture>` WebP hero delivery (`768w`/`1280w`/`1344w`, keeping original `.jpg` fallback).
- Generated `public/og-image.png` (`1200×630`, `179.9 KB`).
- Updated `index.html` with canonical URL (`https://gsconnectlabs.com/`), refined description, full Open Graph/Twitter tags, desktop WebP preload, and factual `Organization` + `WebSite` JSON-LD (3 public email addresses + 6 services only).
- Added `public/robots.txt`, `public/sitemap.xml`, and `vercel.json` (security headers, caching, `trailingSlash: false`, preview-only `noindex`).
- Added corporate `ContactForm.jsx` inside `#contact` using `VITE_WEB3FORMS_ACCESS_KEY` (routed to `projects@gsconnectlabs.com`), synced with service topic selection, with honest missing-key guard.
- Zero runtime/dev dependencies added to `package.json`; all approved brand assets and `master` untouched.

## [0.2.0-v1] — `feature/homepage-v1` (2026-12-27)

### Minimal Footer & Public Contact Refinement (Committed: `cf0aae7`)
- Streamlined the public `#contact` directory (`FinalCta.jsx`) and 3-column footer (`Footer.jsx`) to display **only** the three core customer-facing addresses:
  - `General Enquiries` — `contact@gsconnectlabs.com`
  - `Project Enquiries` — `projects@gsconnectlabs.com`
  - `Customer Support` — `support@gsconnectlabs.com`
- Removed `sales@`, `info@`, `careers@`, and `billing@` from the public homepage footer and contact directory while preserving all 7 aliases in `EMAILS` (`src/data/homepageContent.js`) and internal documentation (`AGENTS.md`, `DECISIONS.md`).
- Simplified the footer to 3 balanced columns: **Brand** (logo, tagline, description), **Company** (`About Us`, `Services`, `Products`, `Contact`), and **Contact** (the 3 core `mailto:` links).

## [0.1.0-v1] — `feature/homepage-v1` (2026-12-26)

### Official Email Integration (Committed: `9aefa12`)
- Added centralized `EMAILS`, `buildMailto()`, `CONTACT_CHANNELS`, `FOOTER_COMPANY_LINKS`, and `FOOTER_CONTACT_LINKS` to `src/data/homepageContent.js`.
- Updated `FinalCta.jsx` (`#contact`) so `"Discuss Your Project"` opens `mailto:projects@gsconnectlabs.com` (with dynamic service topic prefill when navigated from Services), `"General Enquiry"` opens `mailto:contact@gsconnectlabs.com`, and added a clean 4-column directory for General, Projects, Business (`sales@`), and Technical Support (`support@`).
- Reorganized `Footer.jsx` into **Company** (`About Us`, `Contact`, `General Information` → `info@`, `Careers` → `careers@`), **Services**, and **Contact** (`contact@`, `projects@`, `sales@`, `support@`, `billing@`).
- Updated `ServicesPreview.jsx` helper note to reference `projects@gsconnectlabs.com` and `FeaturedProducts.jsx` inline support note to link `support@gsconnectlabs.com`.
- Kept `guru@gsconnectlabs.com` out of public homepage sections as the administrative primary Spacemail mailbox.
- Documented the official email directory and Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`) configuration findings in `AGENTS.md` and `DECISIONS.md`.
- Preserved legacy `src/components/Contact.jsx`, all approved branding assets, and the approved homepage design/layout verbatim.

### Corporate Refinement Pass (Servion-Inspired Direction)
- **Hero Artwork & Composition:** Generated an original 16:9 corporate 3D glass/circuit illustration (`public/brand/hero-engineering-bg.jpg`) and rebuilt `Hero.jsx` as a full-bleed Deep Navy (`#111B45`) corporate hero with directional contrast scrims, exact requested copy hierarchy (`Engineering Excellence | Business Focus | Digital Innovation`), warm orange pill primary CTA (`Discuss Your Project`), and white outline secondary CTA (`Explore Our Capabilities`).
- **Corporate Palette & CTAs:** Updated `tailwind.config.js` and `src/index.css` to `#111B45`, `#0D1930`, `#2875DB`, `#24C5D8`, and `#F59A38` (with dark navy button text on orange for high contrast).
- **Navigation:** Expanded to `Home | Services | Products | Industries | About Us | Contact` + warm orange pill `Let's Talk`, retaining solid white contrast switching on scroll and open mobile menu.
- **Refined GS Brand Mark & Favicons:** Polished interlocking architectural **GS** monogram across `public/brand/*.svg`, `public/favicon.svg`, `favicon-{16,32,48}x48.png`, `apple-touch-icon.png`, and `BrandLogo.jsx`.
- **New & Refined Sections:**
  - `Introduction.jsx` (`#what-we-do`): Asymmetric light editorial layout with crisp interactive pillar tiles mirroring the corporate reference balance.
  - `Industries.jsx` (`#industries`): New 4-column hairline-divided section covering Startups, SMBs, Enterprise Technology Teams, and International Clients.
  - `WhyUs.jsx` (`#why-us`) & `AboutUs.jsx` (`#about`): Separated into distinct light corporate sections with a Deep Navy tagline panel carrying the GS watermark.
  - `FinalCta.jsx` (`#contact`): Warm orange pill `Discuss Your Project` (`mailto:` with dynamic service topic prefill) aligned cleanly with the `guru@gsconnectlabs.com` pill and copy button.
  - `Footer.jsx`: Updated quick links to include `Industries` and `About Us` on Deep Midnight Blue (`#0D1930`).

### Preserved
- Isolated `feature/homepage-v1` branch (`master` untouched), accurate product lifecycle labels, zero unverified claims/social links, and legacy `src/components/*.jsx` files.
