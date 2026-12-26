# CHANGELOG.md

All notable changes to the GS Connect Labs website rebuild are documented in this file.

## [Unreleased] — `feature/homepage-v1` (2026-12-26)

### Refined (Design Refinement Pass)
- **Brand Identity & Logo System:** Designed an original geometric interlocking GS connectivity monogram and created light/dark primary horizontal and symbol-only SVGs under `public/brand/`.
- **Browser Identity & Favicons:** Updated `public/favicon.svg`, generated crisp supersampled PNG fallbacks (`favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`), updated page title to `GS Connect Labs | Software Engineering & Digital Solutions`, and set `theme-color` to `#101D32`.
- **Corporate Color & Typography System:** Replaced bright electric-blue/neon-cyan tokens with a mature corporate palette (`#101D32`, `#253B56`, `#2463B8`, `#2B8C91`, `#F7F8FA`, `#FFFFFF`, `#202A36`, `#667085`) and switched headline typography to `Manrope` paired with `Inter`.
- **Fixed Sticky Navbar Contrast:** Fixed the Tailwind v3 opacity utility bug (`bg-brand-navy/92` compiled to transparent) and upgraded the scrolled sticky header to a solid white bar with dark charcoal navigation links, light-background logo variant, refined blue active indicator, and solid Midnight Navy `Let's Talk` CTA.
- **Hero Redesign:** Removed the fake SaaS architecture dashboard card and replaced it with a brand-led architectural emblem plate anchored by the original GS mark and subtle drafting hairlines.
- **Editorial Layout Overhaul:**
  - `Introduction.jsx`: Replaced 3 identical rounded cards with a hairline-divided horizontal band.
  - `ServicesPreview.jsx`: Replaced 6 identical cards with a sticky left overview rail and numbered editorial rows (`01`–`06`).
  - `FeaturedProducts.jsx` & `ProductMockup.jsx`: Replaced dashboard-like cards with distinct studio specimen plates and explicit placeholder labels.
  - `WhyUs.jsx`: Replaced 4 shadow cards with a Midnight Navy brand panel and open hairline-divided 2×2 value grid.
  - `FinalCta.jsx`: Replaced nested box-in-box CTA with a full-bleed dark corporate band.
- Updated `AGENTS.md`, `DECISIONS.md`, and `CHANGELOG.md`.

### Preserved
- Existing `feature/homepage-v1` branch isolation, working interactive flows (`Explore Service` topic prefill, copy-email button, mobile menu drawer, `Explore Our Products` prototype notice), accurate product statuses, and legacy `src/components/*.jsx` files.
