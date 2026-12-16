---
title: Getting started
description: Install Nyxvirali CSS via npm, CDN or source, wire up the build paths, and learn how the repository is organized.
---

Nyxvirali CSS ships as one compiled stylesheet (plus a JIT and a purged variant)
and an optional JavaScript layer for interactive components. Pick the
installation path that matches your toolchain — all of them consume the same
design tokens.

## Install with npm

```bash
npm install nyxvirali-css-framework
```

The package exposes several entry points through `package.json` `exports`:

| Entry | Import | Use |
| --- | --- | --- |
| Compiled CSS | `nyxvirali-css-framework/css` | Full framework, ready to link |
| JIT CSS | `nyxvirali-css-framework/jit` | Content-scanned subset |
| Sass entry | `nyxvirali-css-framework/scss` | Compile the framework yourself |
| Sass modules | `nyxvirali-css-framework/scss/*` | Layer-by-layer `@use` |
| JavaScript | `nyxvirali-css-framework/js` | Interactive components runtime |
| Plugins | `nyxvirali-css-framework/plugins/*` | Typography, forms, container queries |

Link the compiled stylesheet in your HTML:

```html
<link rel="stylesheet" href="node_modules/nyxvirali-css-framework/dist/nyxvirali.min.css">
```

## Use the Sass source

Import the framework into your own stylesheet and compile with Dart Sass
(≥ 1.79 — the sources use the modern module system and logical properties):

```scss
@use "nyxvirali-css-framework/scss/nyxvirali" as *;
```

Compile with the `node_modules` folder on the load path:

```bash
sass --load-path=node_modules app.scss dist/app.css
```

> [!NOTE]
> `sass` is an optional peer dependency — bring your own version, the
> framework only needs the Dart implementation.

## Choose a build path

Nyxvirali CSS gives you three shipping strategies, all verified in the release
pipeline:

1. **Full build** — `dist/nyxvirali.css` (or `nyxvirali.min.css`). Every component and
   utility, ≈ 23 KB gzipped. Best for prototypes and apps that use most of
   the framework.
2. **JIT build** — `npm run build:jit` scans your content (configured in
   `nyxvirali.config.mjs`) and emits `dist/nyxvirali.jit.min.css` with only the classes
   you actually use, ≈ 10 KB gzipped.
3. **Purged build** — `npm run build:purged` runs the full build through
   PurgeCSS with a configurable safelist, producing `dist/nyxvirali.purged.css`.

Right-to-left layouts get first-class support: `npm run build:rtl` emits
`dist/nyxvirali.rtl.css` and `nyxvirali.rtl.min.css`, generated from the same logical
properties.

## Add the JavaScript layer (optional)

Dropdowns, modals, tabs, accordions, carousels, trees, comboboxes and toasts
are progressive enhancements — the CSS renders correctly without JavaScript.

```html
<script type="module">
  import { init, toast } from "nyxvirali-css-framework/js";
  init(); // wire up every data-nyxvirali-* component on the page
</script>
```

See the [JavaScript page](JAVASCRIPT.md) for the full API and every
`data-nyxvirali-*` hook.

## Project structure

Once installed (or cloned), the repository is organized by layer:

```text
nyxvirali-css-framework/
├── scss/            Sass source, one folder per layer
│   ├── abstracts/   tokens, functions, mixins
│   ├── base/        reset + element defaults
│   ├── layout/      container, grid, stack, cluster
│   ├── components/  30+ component modules
│   ├── forms/       form control styles
│   └── utilities/   the utility API + responsive variants
├── js/              zero-dependency ES modules (nyxvirali.js, position.js)
├── dist/            compiled CSS (full, min, JIT, purged, RTL)
├── packages/        optional plugins (typography, forms, container-queries)
├── docs/            documentation source (this site's content)
└── docs-site/       documentation website compiler + output
```

## Development workflow

```bash
npm install
npm run build          # full + minified + RTL builds
npm run build:jit      # content-scanned JIT build
npm run build:purged   # full build + PurgeCSS
npm run check          # syntax check on every JS module and script
npm test               # node:test — 29 tests
node scripts/contrast-audit.mjs   # 32 WCAG contrast checks
```

Browser checks (`functional-check`, `extended-check`, `matrix-check`,
`cross-engine-check`) require Playwright browsers and a local server on
`127.0.0.1:8931`.

## Browser support

Modern evergreen browsers. The automated battery was verified on Chromium and
Firefox (Blink and Gecko). The WebKit engine run and the manual screen-reader
audit could not be completed in the release environment — run them in your
target environment before certifying for regulated accessibility contexts.
