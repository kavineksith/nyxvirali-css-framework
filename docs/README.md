---
title: Documentation
description: Install Nyxvirali CSS from npm or a CDN, drop the stylesheet into your page, and compose interfaces with the nyx- component and utility layers.
---

Nyxvirali CSS is a modular, Sass-first framework that pairs responsive component
styles with a configurable, content-scanned utility system. This page gets you
from zero to a styled page in under a minute — everything else in these docs
assumes you have completed it.

**Install from npm** (recommended — you also get the Sass entry points, the
JIT scanner and the plugin packages):

```bash
npm install nyxvirali-css-framework
```

**Or use the compiled CSS straight from a CDN / local copy** — no build step
required:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nyxvirali-css-framework@1.0.2/dist/nyxvirali.min.css">
```

**Starter template** — copy this into an `.html` file and open it:

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My NYXVIRALI app</title>
  <link rel="stylesheet" href="dist/nyxvirali.min.css">
</head>
<body>
  <div class="nyx-container nyx-py-6">
    <div class="nyx-card">
      <div class="nyx-card__body nyx-stack">
        <h1 class="nyx-fs-2xl">Hello, Nyxvirali</h1>
        <p class="nyx-text-muted">Responsive components, token-driven theming and a JIT utility build.</p>
        <div class="nyx-cluster">
          <button class="nyx-btn" type="button">Get started</button>
          <button class="nyx-btn nyx-btn--secondary" type="button">Learn more</button>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
```

Rendered live with the framework's real stylesheet — this is what the markup
above produces:

```html demo
<div class="nyx-card" style="max-width: 26rem">
  <div class="nyx-card__body nyx-stack">
    <h1 class="nyx-fs-2xl">Hello, Nyxvirali</h1>
    <p class="nyx-text-muted">Responsive components, token-driven theming and a JIT utility build.</p>
    <div class="nyx-cluster">
      <button class="nyx-btn" type="button">Get started</button>
      <button class="nyx-btn nyx-btn--secondary" type="button">Learn more</button>
    </div>
  </div>
</div>
```

> [!TIP]
> For production, prefer the minified build (`dist/nyxvirali.min.css`, ≈ 23 KB
> gzipped), the content-scanned JIT build (`dist/nyxvirali.jit.min.css`, ≈ 10 KB
> gzipped) or the PurgeCSS build (`dist/nyxvirali.purged.css`).

## Documentation index

| Document | What it covers |
| --- | --- |
| [Getting started](GETTING-STARTED.md) | Installation paths, build pipeline, project structure |
| [Theming](THEMING.md) | Design tokens, semantic colors, dark mode |
| [Layout](LAYOUT.md) | Containers, grid, stacks, clusters, aspect ratios |
| [Utilities](UTILITIES.md) | Complete class reference — spacing, type, color, flex |
| [Components](COMPONENTS.md) | Every component with live examples and markup |
| [Forms](FORMS.md) | Inputs, selects, validation states, input groups |
| [JavaScript](JAVASCRIPT.md) | The runtime, data attributes and module API |
| [Accessibility](ACCESSIBILITY.md) | Contrast engineering, keyboard support, browser support |
| [Design principles](DESIGN-PRINCIPLES.md) | The rules this design system is built on |
| [Migration](MIGRATION.md) | Coming from Nyxvirali CSS, upgrading between versions |
| [FAQ](FAQ.md) | Frequently asked questions |

The compiled documentation website in `docs-site/site/` mirrors these
Markdown files — open `docs-site/site/index.html` in any browser, or rebuild
it at any time with `node docs-site/build.mjs`.
