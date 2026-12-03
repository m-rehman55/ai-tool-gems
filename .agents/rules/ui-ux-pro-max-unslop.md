---
trigger: always_on
description: Enforce UI/UX Pro Max, Unslop, and Agency Design Division standards on every current and future page, component, stylesheet, copy, heading, and card edit in AIToolGems.
---

# Persistent UI/UX Pro Max + Unslop Contract

Every UI, CSS, HTML, copy, or layout change in this repository MUST follow these rules:

1. **Calm Chrome & Token Discipline (`unslop` + `ui-ux-pro-max`):**
   - Never use gradient text (`background-clip: text; -webkit-text-fill-color: transparent`) on headings, logos, or prices — use solid high-contrast ink (`#173c35`, `#175c4d`).
   - Never use neon glows, colored shadows, pulsing blobs, or gratuitous `backdrop-filter` glass bloat — derive depth from subtle neutral hairlines (`1px solid rgba(23, 60, 53, 0.10)`) and quiet neutral shadows.
   - Use `font-variant-numeric: tabular-nums` on all PKR/USD prices, discounts, counts, and tables.
   - Keep spacing on a `4px` scale (`4, 8, 12, 16, 20, 24, 32, 48px`) and maintain consistent padding across sibling cards.

2. **Icons & Copy Craft:**
   - Never use decorative emojis (`🔥`, `⚡`, `🛡️`, `🟢`, `✨`, `💎`) as UI icons in headings, nav items, buttons, badges, card specs, or footer links — use crisp inline SVGs (`#i-shield`, `#i-bolt`, `#i-check`) or clean text.
   - Keep headings direct, grounded, and free of AI hype words or unnecessary trailing punctuation (preserving only test-locked headings such as `<h2>Trending 3D gems.</h2>`).

3. **Accessibility, Touch Targets & Responsive Parity:**
   - Minimum `44x44px` tap targets on primary mobile/tablet interactive controls (`min-height: 44px`).
   - Minimum `4.5:1` text contrast (`WCAG 2.2 AA`), explicit `:focus-visible` rings, `prefers-reduced-motion` support, and `0` horizontal overflow across `1440px`, `1366px`, `768px`, `390px`, `360px`, and `320px`.
   - Use `scripts/build_header.py` and `scripts/build_footer.py` whenever modifying global header or footer markup so all `280+` pages stay unified.
