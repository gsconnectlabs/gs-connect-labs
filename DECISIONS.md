# DECISIONS.md — Architectural & Design Decisions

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
