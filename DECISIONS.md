# DECISIONS.md — Architectural & Design Decisions

## 2026-12-31 — Production Launch (`https://gsconnectlabs.com`)

### 1. GitHub PR #1 & Vercel Production Release
- Merged `feature/homepage-v1` (`59a8579`) → `master` via Pull Request #1 (`--merge`, preserving Git history): merge commit **`3fb44802fda7539e16aad1af808a6070c20b4d03`**.
- Extended Vercel env var `VITE_WEB3FORMS_ACCESS_KEY` (`i1k0PUzYTyiI4Dr8`, encrypted) to `target: ["preview", "production"]` without altering or exposing its value.
- Production deployment **`dpl_B8pSsDTg2BrcLSfzQ7qoCERTPAXe`** reached `READY` (`target: production`, `githubCommitRef: master`, `githubCommitSha: 3fb44802fda7539e16aad1af808a6070c20b4d03`).

### 2. Custom Domains, Spaceship DNS & Spacemail Preservation
- Attached `gsconnectlabs.com` (primary apex, `verified: true`) and `www.gsconnectlabs.com` (`verified: true`, `308` redirect to `gsconnectlabs.com`) to Vercel project `gs-connect-labs`.
- Added **only** 2 website Custom DNS records in Spaceship Advanced DNS (zero conflicts beforehand; zero nameserver/email changes):
  - `A` `@` → `216.198.79.1` (`TTL: 30 min`)
  - `CNAME` `www` → `befadb8b855b8d10.vercel-dns-017.com` (`TTL: 30 min`)
- Preserved **all 5 Spacemail records** (`MX` `0 mx1/mx2.spacemail.com`, `_autodiscover._tcp` `SRV`, SPF `TXT` `v=spf1 include:spf.spacemail.com ~all`, `spacemail._domainkey` DKIM `TXT`) and both `NS` records (`launch1/launch2.spaceship.net`) identically.
- Vercel `get_domain_config` reports `misconfigured: false` on both domains (`configuredBy: "A"` and `"CNAME"`). Public resolvers (`launch1.spaceship.net`, `1.1.1.1`, `8.8.8.8`) and local `www.gsconnectlabs.com` resolve cleanly; local ISP router cache still held the pre-edit negative apex SOA (`TTL ~974s` remaining at time of audit).

### 3. HTTPS, Security Headers, SEO & Live QA
- Let's Encrypt YE1 TLS certificates issued and valid (`Dec 31 2026` – `Mar 31 2027`) for both `gsconnectlabs.com` and `www.gsconnectlabs.com`.
- `http://gsconnectlabs.com/` → `308` to `https://gsconnectlabs.com/`; `https://www.gsconnectlabs.com/` → `308` to `https://gsconnectlabs.com/`.
- Production returns `200 OK` with `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and **no** `X-Robots-Tag: noindex`. `https://gs-connect-labs.vercel.app/` retains `X-Robots-Tag: noindex, nofollow`.
- Verified `robots.txt` (`200 OK`), `sitemap.xml` (`200 OK`), `og-image.png` (`200 OK`), favicons, WebP hero images (`1344w`, `768w`), canonical `https://gsconnectlabs.com/`, valid `Organization` + `WebSite` JSON-LD, exact 3 public emails (`contact@`, `projects@`, `support@`), zero console errors, zero mixed content, and zero horizontal overflow across `1920`, `1440`, `1024`, `768`, `390`, `360`.
- **Contact Form production test status:** Form renders `"Enquiries are routed to projects@gsconnectlabs.com."` (no `"Preview mode:"` warning). One live test submission was triggered from `https://gsconnectlabs.com/#contact` during automated QA, but the client navigated away after 5s while `"Sending Enquiry..."` was still pending (`net::ERR_ABORTED`). Awaiting owner confirmation of Spacemail receipt before marking live production delivery verified; if absent, run one clean submission awaiting the full API response.

### 4. Documentation Commit Strategy
- Launch documentation updates are committed to `feature/homepage-v1` only to avoid triggering an unnecessary Production redeployment on `master`.

## 2026-12-28 — Phase 3: Vercel Preview & Live Web3Forms Verification (`feature/homepage-v1`)

- Deployed `feature/homepage-v1` to Vercel **Preview** (`target: null`, `X-Robots-Tag: noindex, nofollow` confirmed live on `/`, `/robots.txt`, `/sitemap.xml`, favicons, OG image, and WebP hero variants).
- Hardened `src/components/homepage/ContactForm.jsx` (`0755008`): enforced real `botcheck` honeypot blocking (stopping spam client-side before API submission and passing `botcheck` state) plus trimmed whitespace-only validation for `name`, `email`, and `message`.
- Configured `VITE_WEB3FORMS_ACCESS_KEY` exclusively under Vercel **Preview** (`encrypted`, outside Git); never stored in local repo or committed to Git.
- **Live end-to-end delivery confirmed (2026-12-28):** A real test enquiry submitted from the live Vercel Preview (`0755008`) was received successfully in the **Spacemail** inbox at `projects@gsconnectlabs.com`.
- **Production cutover pending:** `VITE_WEB3FORMS_ACCESS_KEY` is not yet set for `Production`; `gsconnectlabs.com` is not yet attached to Vercel or configured in Spaceship DNS; `master` remains untouched at `609ab58`.

## 2026-12-27 — Phase 2 SEO, Prerendering, Performance & Web3Forms (`feature/homepage-v1`)

### 1. Build-Time React `renderToString` Prerendering (Zero New Dependencies)
- Added `src/entry-server.jsx` and `scripts/prerender.mjs`, updating `"build"` to `vite build && node scripts/prerender.mjs`.
- `src/main.jsx` uses `hydrateRoot` when `#root` contains prerendered HTML and falls back to `createRoot` during `vite dev`.
- Updated `Reveal.jsx` and `Hero.jsx` to keep initial SSR output at `opacity: 1` (preventing invisible below-the-fold HTML for crawlers and eliminating above-the-fold LCP fade delay).

### 2. Canonical Domain, Hosting Safety & DNS Cutover Checklist
- Configured `https://gsconnectlabs.com` across canonical `<link>`, Open Graph, Twitter Card, `public/robots.txt`, `public/sitemap.xml`, and `Organization` / `WebSite` JSON-LD (using only the 3 public email addresses; zero fabricated ratings/reviews/handles).
- Added `vercel.json` with `trailingSlash: false`, security headers, long immutable `/assets/*` caching, `/sitemap.xml` XML header, and `X-Robots-Tag: noindex, nofollow` strictly for `*.vercel.app` hosts.
- **Verified pre-cutover state (read-only audit, 2026-12-27):** `gsconnectlabs.com` is NOT yet attached to Vercel project `gs-connect-labs` (`prj_Rhj53sETE6AWmQBiup1zPNzFCZo2`); Spaceship DNS hosts live Spacemail MX records (`mx1.spacemail.com`, `mx2.spacemail.com`) with no `A` or `www` `CNAME` records yet. Preserve all MX/SPF/DKIM records when adding `A @ -> 216.198.79.1` and `CNAME www -> befadb8b855b8d10.vercel-dns-017.com.`.

### 3. Corporate Web3Forms Contact Form (`ContactForm.jsx`)
- Added a clean corporate Deep Navy enquiry form inside `#contact`, synced with the Services `"Explore Service"` topic selector and protected by a honeypot (`botcheck`) and honest missing-key guard (never reports false success).
- Requires `VITE_WEB3FORMS_ACCESS_KEY` generated at `https://web3forms.com` for `projects@gsconnectlabs.com` in local `.env` and Vercel Environment Variables, plus end-to-end delivery testing before public launch.

### 4. Asset & LCP Optimisation
- Generated `public/og-image.png` (`1200×630`, `179.9 KB`) and responsive hero WebPs (`hero-engineering-bg-768.webp` `16.1 KB`, `1280.webp` `32.9 KB`, `1344.webp` `33.4 KB` — down from `480.9 KB` JPEG) while retaining the original `.jpg` as `<picture>` fallback and adding a desktop preload link.

## 2026-12-26 — Official Email Integration (`feature/homepage-v1`)

### Official Spacemail Alias Directory
All seven public aliases route to the single primary Spacemail mailbox (`guru@gsconnectlabs.com`). No separate mailbox login functionality or billing/recruitment portals are implemented.

| Address | Purpose | Website Placement | Default Subject |
| --- | --- | --- | --- |
| `guru@gsconnectlabs.com` | Primary administrative mailbox | Internal/docs only (not displayed publicly on homepage) | — |
| `contact@gsconnectlabs.com` | General business enquiries | `#contact` CTA (`General Enquiry`), Contact directory, Footer `Contact` | `General Enquiry - GS Connect Labs` |
| `projects@gsconnectlabs.com` | Custom software & new project discussions | `#contact` primary CTA (`Discuss Your Project`, dynamic service topic prefill), Services rail hint, Contact directory, Footer `Contact` | `New Project Enquiry - GS Connect Labs` |
| `sales@gsconnectlabs.com` | Business development & partnerships | Contact directory, Footer `Contact` | `Business Enquiry - GS Connect Labs` |
| `support@gsconnectlabs.com` | Existing customer & product technical support | Contact directory, Products prototype support note, Footer `Contact` | `Technical Support Request - GS Connect Labs` |
| `info@gsconnectlabs.com` | General company information | Footer `Company` | `General Information Request - GS Connect Labs` |
| `careers@gsconnectlabs.com` | Job applications & recruitment | Footer `Company` | `Careers Enquiry - GS Connect Labs` |
| `billing@gsconnectlabs.com` | Invoices & billing enquiries | Footer `Contact` | `Billing Enquiry - GS Connect Labs` |

### Minimal Public Footer & Contact Display (2026-12-27 Update)
- Public homepage displays **only** `contact@gsconnectlabs.com` (General Enquiries), `projects@gsconnectlabs.com` (Project Enquiries), and `support@gsconnectlabs.com` (Customer Support) in both `#contact` and the streamlined 3-column footer.
- `sales@`, `info@`, `careers@`, and `billing@` remain active Spacemail aliases documented above and retained in `EMAILS` (`src/data/homepageContent.js`), but are intentionally omitted from the public homepage footer and contact directory to keep it clean and minimal.

### Existing Web3Forms Contact Form Inspection
- Legacy `src/components/Contact.jsx` (retained on branch, not mounted by Homepage V1 `App.jsx`) remains untouched and preserves client-side validation, honeypot (`botcheck`), Web3Forms submission via `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`, and honest error messaging when unconfigured (no false success).
- Neither `gs-connect-labs-v1/.env` nor `C:\MyAppProjects\gs-connect-labs\.env` exists locally; `.env.example` documents `VITE_WEB3FORMS_ACCESS_KEY`.
- **Remaining verification / Phase 2 action:** Configure `VITE_WEB3FORMS_ACCESS_KEY` in local `.env` and Vercel Project Settings before wiring the form onto the dedicated Contact page, and update its hardcoded `CONTACT_EMAIL` fallback from `guru@gsconnectlabs.com` to `contact@gsconnectlabs.com`.

## 2026-12-26 — Servion-Inspired Corporate Design Refinement (`feature/homepage-v1`)

### 1. Full-Bleed Deep Royal-Navy Hero with Bespoke Artwork
- **Decision:** Replace the previous right-side emblem card with an original, high-resolution 16:9 corporate technology illustration (`/brand/hero-engineering-bg.jpg`) generated specifically for GS Connect Labs (translucent sapphire-glass architectural rings + hexagonal circuit core + cyan/electric-blue fiber traces + single warm amber glint, zero text/faces/logos). Blend seamlessly into `#111B45` with directional left/top/bottom vignettes on desktop, and stack headline → copy → CTAs → artwork on mobile/tablet.
- **Rationale:** Matches the corporate authority and dramatic composition of the design reference while maintaining a 100% original GS Connect Labs identity.

### 2. Refined Corporate Palette + Selective Warm Orange CTAs
- **Decision:** Update `corp.*` tokens in `tailwind.config.js` to Deep Navy `#111B45`, Midnight Blue `#0D1930`, Electric Blue `#2875DB`, Cyan `#24C5D8`, and Warm Orange `#F59A38`. Apply `#F59A38` selectively on prominent pill CTAs (`Let's Talk`, `Discuss Your Project`, `Explore Services`) using **deep navy `#0D1930` button text** for WCAG AAA contrast (never low-contrast white text on orange).
- **Rationale:** Delivers confident visual hierarchy and unmistakable CTA clarity across both dark and light sections.

### 3. Executive Architectural GS Monogram (Refined V3)
- **Decision:** Refine the geometric interlocking **GS** monogram into balanced, crisp flat-terminal strokes with generous optical whitespace between `G` (White/Navy) and `S` (Electric/Sky Blue) connected by a Cyan (`#24C5D8`) crossbar spur. Deliver horizontal light/dark SVGs, compact mark SVGs, `favicon.svg`, and supersampled PNG fallbacks (`16×16`, `32×32`, `48×48`, `180×180`).
- **Rationale:** An intermediate rounded draft showed tail crowding at small sizes; the refined flat-terminal monogram reads unmistakably as **GS** at every scale from 16px favicons to large headers.

### 4. Complete Corporate Navigation & Section Architecture
- **Decision:** Include `Home | Services | Products | Industries | About Us | Contact` + warm-orange pill `Let's Talk` in the sticky header (dark translucent navy over hero, solid crisp white with dark text on scroll or open mobile menu). Add dedicated `#industries` (audience segments: Startups, SMBs, Enterprise Tech Teams, International Clients) and separate `#why-us` and `#about` sections so every navigation link maps to authentic, non-fabricated content.
- **Rationale:** Supports business owners, startup founders, and enterprise decision makers with clear, intuitive navigation and zero invented claims.

## Earlier Decisions Retained
- Isolated `feature/homepage-v1` git branch via worktree off `master` (`609ab58`).
- Existing JS/JSX + React 18 + Vite 5 + Tailwind 3 + Framer Motion 11 + Lucide React stack retained without extra runtime dependencies.
- Legacy `src/components/*.jsx` files preserved intact on the branch.
- Zero unverified testimonials, stats, client logos, download links, or social media URLs.
- `<MotionConfig reducedMotion="user">`, skip link, keyboard focus rings, and `Escape`-to-close mobile drawer preserved.
