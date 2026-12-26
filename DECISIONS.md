# DECISIONS.md — Architectural & Design Decisions

## 2026-12-26 — Homepage V1 Design Refinement

### 1. Original Interlocking GS Brand Mark & SVG Asset Suite
- **Decision:** Replace the generic rounded-square text badge with a custom geometric interlocking **GS** monogram combining architectural proportions with a muted-teal horizontal connector bridge (`G` in Midnight Navy/White, connector bar in Muted Teal, `S` in Refined Blue). Deliver light/dark horizontal logos and symbol-only SVGs in `public/brand/`, plus `favicon.svg` and supersampled PNG fallbacks (`16×16`, `32×32`, `48×48`, `180×180`).
- **Rationale:** Establishes a distinctive, ownable brand mark suitable for websites, favicons, app icons, and documents while remaining legible at 16px.

### 2. Mature Corporate Color System & Typography
- **Decision:** Transition from bright electric-blue/neon-cyan SaaS styling to a restrained corporate system (`#101D32` Deep Midnight Navy, `#253B56` Slate Blue, `#2463B8` Refined Blue, `#2B8C91` Muted Teal, `#F7F8FA` Warm Off-White, `#FFFFFF` Surface, `#202A36` Dark Charcoal, `#667085` Muted Text) paired with `Manrope` (display/headings) and `Inter` (body/UI).
- **Rationale:** Communicates dependability, maturity, and mid-sized software engineering credibility rather than a template-generated startup landing page.

### 3. Sticky Navigation Contrast Fix (Root Cause + Corporate Upgrade)
- **Root Cause Found:** The previous header used `bg-brand-navy/92`, which is not a built-in Tailwind v3 opacity utility (`90` and `95` exist; `92` requires bracket syntax), leaving the scrolled header transparent with white text over white sections.
- **Decision:** Use a solid `#101D32/95` header over the dark hero, and switch cleanly on scroll (`scrollY > 36`) or mobile-menu open to a solid **white** header (`bg-white border-b border-corp-line shadow-corp-nav`) with dark charcoal text, light-background logo variant, refined blue active underline, and Midnight Navy `Let's Talk` CTA.
- **Rationale:** Guarantees crisp contrast in both hero and scrolled states and matches established corporate engineering site conventions.

### 4. Brand-Led Hero Composition (Replacing Fake Dashboard)
- **Decision:** Remove the multi-tier SaaS architecture dashboard card from the hero and replace it with a restrained, brand-led geometric emblem plate framing the custom GS monogram inside subtle drafting hairlines, corner registration marks, and the tagline.
- **Rationale:** Avoids presenting a fabricated dashboard interface and puts brand credibility front and center.

### 5. Editorial Corporate Layouts (Breaking Repetitive Cards)
- **Decision:**
  - **Introduction:** Hairline-divided 3-column horizontal band on pure white instead of 3 identical rounded cards.
  - **Services:** Asymmetric sticky-rail overview + numbered hairline-separated editorial rows (`01`–`06`) on warm off-white `#F7F8FA` instead of a 3×2 grid of identical cards.
  - **Products:** Tinted studio specimen plates with distinct visual treatments for QuickVault (stacked card emblem), Illam Naalkaati (editorial Tamil desk calendar emblem), UPI QR Pay (minimal non-scannable QR card motif), and CareGuru (desktop utility emblem), with clean open-text metadata below.
  - **Why Us:** Midnight Navy tagline panel with subtle GS watermark + open hairline-divided 2×2 value grid.
  - **Final CTA:** Full-bleed dark band without a nested rounded card container.
- **Rationale:** Creates visual variety, clear reading hierarchy, and an art-directed corporate tone.

## Earlier Decisions Retained
- Isolated `feature/homepage-v1` git branch via worktree off `master` (`609ab58`).
- Existing JS/JSX + React 18 + Vite 5 + Tailwind 3 + Framer Motion 11 + Lucide React stack retained without adding runtime dependencies.
- Existing `src/components/*.jsx` files preserved intact on the branch.
- Zero unverified testimonials, stats, download links, or social media URLs.
- `<MotionConfig reducedMotion="user">`, skip link, keyboard focus rings, and `Escape`-to-close mobile drawer preserved.
