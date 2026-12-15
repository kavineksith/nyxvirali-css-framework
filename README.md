# Nyxvirali CSS

**Modern. Responsive. Scalable.** — a modular Sass-first framework combining responsive component styles with a configurable, content-scanned utility system.

> ## Project status
> **v1.0.2 — hardening release.** This release makes the framework's typography, spacing and breakpoints **fully fluid and user-font-respecting** (`clamp()` font sizes, `em` breakpoints, `rem` spacing, `font-size: 100%` on `:root`), ships a comprehensive live demo, and adds a full compliance documentation set (privacy, security, accessibility, third-party licenses, code of conduct). The public API — class names, `data-nyxvirali-*` attributes, token names, JS exports — is **unchanged**; only the underlying values became fluid, so this is a semver patch. See [CHANGELOG.md](CHANGELOG.md).
>
> This project is **not yet used in production at scale**. It was built as a **personal portfolio project** to demonstrate Sass architecture, a JIT utility system, cross-engine CSS parity and WCAG contrast engineering. It is published publicly so the work can be reviewed and reused. Treat it as an early release: try it, build with it, and send feedback.

Nyxvirali CSS continues the component conventions of the earlier Nyxvirali CSS source. The existing `nyx-` class prefix, `Nyxvirali` JavaScript global/API and `data-nyxvirali-*` attributes remain compatible — these are documented legacy public API namespaces, not defects. The product name is Nyxvirali; the `@nyxvirali` npm scope owns the package.

---

## Installation

Nyxvirali CSS is distributed primarily as a **self-contained archive** — no package manager is required.

### Manual download (recommended)

1. Download and unzip the `NYXVIRALI-CSS-v1.0.2.zip` release archive.
2. Link the stylesheet and load the JS runtime from your page:

```html
<link rel="stylesheet" href="nyxvirali-css-framework/dist/nyxvirali.min.css">
<script type="module" src="nyxvirali-css-framework/js/nyxvirali.js"></script>
```

3. Initialize the JS runtime (wires up every `data-nyxvirali-*` component on the page):

```html
<script type="module">
  import { init } from "./nyxvirali-css-framework/js/nyxvirali.js";
  init();
</script>
```

That's it — no build step, no bundler, no CDN required. For Sass-source integration, import the source instead:

```scss
@use "nyxvirali-css-framework/scss/nyxvirali" as *;
```

### npm (secondary)

If you prefer a package manager, Nyxvirali CSS is also installable from npm. Note that the framework is distributed **primarily as a self-contained archive**; the npm package is a convenience mirror.

```bash
npm install nyxvirali-css-framework
```

```html
<link rel="stylesheet" href="node_modules/nyxvirali-css-framework/dist/nyxvirali.min.css">
<script type="module" src="node_modules/nyxvirali-css-framework/js/nyxvirali.js"></script>
```

## Compliance & privacy

Nyxvirali CSS is built to be safe to drop into any page — including regulated, accessibility-audited and privacy-sensitive contexts.

- **Zero runtime dependencies.** The shipped `dist/*.css` and `js/*.js` depend on nothing but a standards-compliant browser. No CDN calls, no external fonts, no analytics.
- **Zero data collection.** The framework collects no personal data, sets no cookies, makes no network requests at runtime (no `fetch`, no `XMLHttpRequest`, no beacons). The only client-side storage is the user's color-mode preference in `localStorage`. See [PRIVACY.md](PRIVACY.md).
- **WCAG 2.2 Level AA.** Keyboard navigation, focus management, reduced-motion, forced-colors, ≥ 44px touch targets, semantic HTML and ARIA patterns throughout. See [Accessibility](#accessibility) below and [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **MIT licensed.** Commercial use, modification, distribution and private use all permitted. See [LICENSE](LICENSE).
- **RTL & internationalization.** Full right-to-left support via CSS logical properties; UTF-8 throughout; no hardcoded locale strings in the runtime.
- **Global data-protection compliant.** Because the framework collects no data, GDPR, UK GDPR, CCPA/CPRA, LGPD, PIPEDA, PDPA, POPIA, APPI and the DPDP Act 2023 are satisfied by design.

Full compliance matrix: [COMPLIANCE.md](COMPLIANCE.md). Security policy and vulnerability reporting: [SECURITY.md](SECURITY.md). Build/test dependency attribution (none ship to runtime): [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md). Community standards: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Accessibility

Nyxvirali CSS targets **WCAG 2.2 Level AA** conformance:

- **Keyboard navigation** — every JS-driven component (modal, dropdown, tabs, accordion, offcanvas, popover, combobox, tree, carousel, color-mode) is fully operable from the keyboard. Focus is trapped inside dialogs and restored to the invoking element on close.
- **Focus management** — every interactive element shows a visible `:focus-visible` ring (2px outline + 2px offset), preserved under `forced-colors` mode.
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` collapses transitions to 0ms and disables animations.
- **Forced colors** — `@media (forced-colors: active)` preserves outlines and renders visible borders so the UI is legible in Windows High Contrast mode.
- **Touch targets** — interactive controls meet a minimum 2.75rem (44px at the 16px default) on coarse pointers; the minimum is itself a fluid `clamp()` so it scales with the user's root font size.
- **Semantic HTML & ARIA** — native semantics first (`<dialog>`, `<details>`, `<button>`, `<nav>`, `<main>`); ARIA only where native semantics are insufficient (`aria-expanded`, `aria-selected`, `aria-current`, `role="tree"`, etc.).
- **Color contrast** — every text token, control state and focus indicator is computed to meet 1.4.3 (≥ 4.5:1 normal text) and 1.4.11 (≥ 3:1 UI components) in both light and dark themes.

See [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) for the component-by-component reference.

## Responsive & fluid typography

Nyxvirali CSS never overrides the user's browser font-size preference. The strategy:

- **`:root { font-size: 100%; }`** — the root inherits the user's chosen size. Never `16px`, never `62.5%`.
- **Fluid font sizes via `clamp()`** — every display/heading/body font-size token is `clamp(min, preferred, max)` where `preferred` interpolates with `vw`, so text scales smoothly between the min and max viewport widths without jumping at breakpoints.
- **Spacing in `rem`** — paddings, margins, gaps, grid gutters and control heights are in `rem` (or `em` when they should scale with the element's own font size), so they grow proportionally when the user raises their font size.
- **Breakpoints in `em`** — `@media (min-width: …)` queries use `em` values (relative to the user's root font size). A user on a 24px root font hits the mobile layout at the same window pixel width as a 16px user, instead of being locked into the desktop layout. This is the single most important accessibility fix in the framework.
- **Borders, shadows and transforms stay in `px`** — 1px and 2px border widths, shadow offsets/blurs and pixel-stepped transforms are intentionally pixel-crisp; they should not blur when the user zooms.

The result: an end user who sets their browser default to 24px gets proportionally larger text, spacing and controls, and the layout reflows at the correct width — with no integrator action required.

## Internationalization & RTL

Nyxvirali CSS uses **CSS logical properties** throughout (`margin-inline`, `padding-inline`, `inset-inline`, `border-inline-*`, `border-block-*`, `border-start-*-radius`, `border-end-*-radius`). Setting `dir="rtl"` on `<html>` (or any ancestor) reflows every component correctly with no override sheet. The optional `dist/nyxvirali.rtl.css` add-on flips the few intentionally-physical affordances (carousel chevrons, off-canvas slide direction).

Verified RTL scripts: Arabic, Hebrew, Persian (Farsi), Urdu. UTF-8 throughout; no hardcoded locale strings in the runtime JS; date and number formatting left to the integrator (the `nyx-datepicker` uses the native `<input type="date">`, which the browser localizes per the user's locale).

## Browser support

Targeted via [browserslist](https://browsersl.ist/): `> 0.5%, last 2 versions, not dead`.

Supported:

- Chrome, Edge, Firefox, Safari, Opera (current and previous major version).
- Mobile: iOS Safari, Android Chrome.
- The native `<dialog>` element (used by modal/offcanvas/popover) requires Chrome 37+, Edge 79+, Firefox 98+, Safari 15.4+; older browsers ignore the JS enhancement and the components render as styled, non-modal elements.

**Not supported:** Internet Explorer 11 and any browser outside the browserslist target. No polyfills are shipped.

## Demo

Open **[`demo/index.html`](demo/index.html)** directly in any browser (no server required — it loads from `file://`). The demo is a single self-contained page covering **every** NYXVIRALI component — buttons, button-group, accordion, alert, avatar, badge, breadcrumb, card, carousel, chip, close, color-mode, combobox, datepicker, dropdown, floating labels, form controls, list, modal, nav, navbar, offcanvas, pagination, placeholder, popover, progress, skeleton, table, tabs, toast, tooltip and tree — all live and interactive. It also demonstrates the fluid-typography strategy with a live root-font-size slider, an RTL toggle, and a color-mode switcher.

## Quick start

```html
<link rel="stylesheet" href="dist/nyxvirali.css">
```

For production use the minified (`dist/nyxvirali.min.css`), JIT (`dist/nyxvirali.jit.min.css`) or PurgeCSS (`dist/nyxvirali.purged.css`) build.

```scss
@use "nyxvirali-css-framework/scss/nyxvirali";
```

Compile with Dart Sass and the `node_modules` load path.

```html
<div class="nyx-container nyx-py-6">
  <div class="nyx-card">
    <div class="nyx-card__body">
      <h1 class="nyx-fs-3xl">Hello, Nyxvirali</h1>
      <button class="nyx-btn">Continue</button>
    </div>
  </div>
</div>
```

## Features

- **Sass-first modular source** — base, layout, components, forms, utilities
- **Responsive component and utility layers** with a configurable utility API
- **Light/dark token sets** and RTL-aware logical properties
- **Full, JIT and PurgeCSS build paths** — ship the whole framework or a content-scanned subset
- **JavaScript interactions** with native `<dialog>`-based overlays (modal, offcanvas, toast, dropdown, combobox, tabs, accordion, popover)
- **WCAG contrast engineering** — computed contrast audits for every text, control, state and focus indicator in light and dark themes
- **Cross-engine parity** — the coverage matrix and cross-engine checks run on Chromium and Firefox

## Documentation

**Browse the documentation website** — open `docs-site/site/index.html`, or rebuild it with:

```bash
node docs-site/build.mjs
```

The site compiles straight from the Markdown sources in `docs/` and includes live component demos, client-side search, a copy button on every code block, a light/dark theme toggle and an on-this-page table of contents.

Markdown sources (also readable on any file host):

- [`docs/README.md`](docs/README.md) — documentation index and quick start
- [`docs/GETTING-STARTED.md`](docs/GETTING-STARTED.md) — setup and first build
- [`docs/THEMING.md`](docs/THEMING.md) — design tokens and themes
- [`docs/LAYOUT.md`](docs/LAYOUT.md) — containers, grid, stack, cluster, switcher
- [`docs/UTILITIES.md`](docs/UTILITIES.md) — complete utility class reference
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — components with live examples
- [`docs/FORMS.md`](docs/FORMS.md) — form controls and validation states
- [`docs/JAVASCRIPT.md`](docs/JAVASCRIPT.md) — the JS runtime and `data-nyxvirali-*` API
- [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md) — accessibility and browser support
- [`docs/DESIGN-PRINCIPLES.md`](docs/DESIGN-PRINCIPLES.md) — the design-system rules
- [`docs/MIGRATION.md`](docs/MIGRATION.md) — migration and compatibility
- [`docs/FAQ.md`](docs/FAQ.md) — frequently asked questions
- [`CHANGELOG.md`](CHANGELOG.md) — release history

See `nyxvirali.config.mjs` for content scanning and safelist configuration.

## Development

```bash
npm install
npm run build          # full + minified + RTL
npm run build:jit      # content-scanned JIT build
npm run build:purged   # full build + PurgeCSS
npm run check          # node --check on every JS module and script
npm test               # node:test — 29 tests
node scripts/contrast-audit.mjs   # 32 WCAG contrast checks
```

Browser checks (`functional-check`, `extended-check`, `matrix-check`, `cross-engine-check`) require Playwright browsers and a local server on `127.0.0.1:8931`.

## License

MIT © Nyxvirali CSS contributors. See [`LICENSE`](LICENSE).
