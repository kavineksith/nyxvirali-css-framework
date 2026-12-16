---
title: Theming
description: Every color, radius, shadow and font size in Nyxvirali CSS flows from CSS custom properties — retheme the framework without touching a single selector.
---

Theming in Nyxvirali CSS is token-driven. The compiled stylesheet defines one
layer of CSS custom properties (the `--nyx-*` namespace) and every component
and utility consumes them. Override the tokens and the whole UI follows.

> [!NOTE]
> The `--nyx-*` token prefix (like the `nyx-` class prefix and the `Nyxvirali`
> JavaScript global) is **documented, stable public API** carried forward
> from the framework's Nyxvirali CSS lineage — it is not a defect, and it will not
> be renamed within a major version.

## How themes work

The token layer uses the CSS `light-dark()` function with a
`color-scheme` declaration, plus explicit overrides:

```text
:root                      → light-dark() token pairs (default)
[data-theme="light"]       → forces the light palette
[data-theme="dark"]        → forces the dark palette
:root:not([data-theme])    → follows prefers-color-scheme
```

Set the attribute on `<html>` to pin a theme, or let the OS decide:

```html demo
<html data-theme="dark">…</html>
```

The color-mode component gives users a switcher with a *system* option —
drop it anywhere and it works with the JavaScript runtime:

```html demo
<div class="nyx-color-mode" data-nyxvirali-color-mode>
  <button class="nyx-color-mode__btn" data-nyxvirali-theme="light" aria-label="Light theme">○</button>
  <button class="nyx-color-mode__btn" data-nyxvirali-theme="dark" aria-label="Dark theme">●</button>
  <button class="nyx-color-mode__btn" data-nyxvirali-theme="system" aria-label="System theme">◐</button>
</div>
```

## Core token groups

### Surfaces and text

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--nyx-surface` | `#fff` | `#0f172a` | page background |
| `--nyx-surface-sunken` | `#f8fafc` | `#020617` | wells, table stripes |
| `--nyx-surface-raised` | `#fff` | `#1e293b` | cards, popovers |
| `--nyx-surface-overlay` | `#fff` | `#1e293b` | modals, drawers |
| `--nyx-border` | `#e2e8f0` | `#334155` | hairlines |
| `--nyx-border-strong` | `#cbd5e1` | `#475569` | inputs, emphasis |
| `--nyx-text` | `#0f172a` | `#f1f5f9` | body copy |
| `--nyx-text-muted` | `#475569` | `#cbd5e1` | secondary copy |
| `--nyx-text-subtle` | `#64748b` | `#94a3b8` | captions, hints |
| `--nyx-text-inverted` | `#fff` | `#0f172a` | text on accent fills |

### Semantic colors

| Token | Light | Dark | Pair with |
| --- | --- | --- | --- |
| `--nyx-primary` | `#2563eb` | `#60a5fa` | `--nyx-primary-contrast` |
| `--nyx-success` | `#15803d` | `#4ade80` | `--nyx-success-subtle` |
| `--nyx-warning` | `#b45309` | `#fbbf24` | `--nyx-warning-subtle` |
| `--nyx-danger` | `#b91c1c` | `#f87171` | `--nyx-danger-subtle` |
| `--nyx-info` | `#0e7490` | `#22d3ee` | `--nyx-info-subtle` |
| `--nyx-focus` | `#2563eb` | `#93c5fd` | focus rings |

Every text/background pair in both themes passes the WCAG AA contrast
threshold — the release pipeline audits 32 pairs programmatically
(`node scripts/contrast-audit.mjs`).

### Shape, depth and type

```css
:root {
  /* radius */
  --nyx-radius-sm: 0.25rem;   --nyx-radius-md: 0.5rem;
  --nyx-radius-lg: 0.75rem;   --nyx-radius-xl: 1rem;
  --nyx-radius-2xl: 1.5rem;   --nyx-radius-full: 9999px;

  /* elevation */
  --nyx-shadow-sm: 0 1px 2px 0 var(--nyx-shadow-color);
  --nyx-shadow-md: 0 4px 6px -1px var(--nyx-shadow-color), …;
  --nyx-shadow-lg: 0 10px 15px -3px var(--nyx-shadow-color), …;
  --nyx-shadow-xl: 0 20px 25px -5px var(--nyx-shadow-color), …;

  /* z-index scale */
  --nyx-z-dropdown: 1000;  --nyx-z-sticky: 1010;  --nyx-z-fixed: 1020;
  --nyx-z-backdrop: 1040;  --nyx-z-modal: 1050;   --nyx-z-popover: 1060;
  --nyx-z-tooltip: 1070;   --nyx-z-toast: 1080;

  /* typography */
  --nyx-font-sans: system-ui, -apple-system, "Segoe UI", Roboto, …;
  --nyx-font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, …;
  --nyx-fs-base: 16px;
  --nyx-fs-3xl: clamp(26px, 0.4167vw + 24.67px, 30px); /* fluid */
}
```

The `--nyx-fs-lg` through `--nyx-fs-7xl` sizes are fluid — they scale smoothly
with the viewport using `clamp()`, so headings never jump at breakpoints.

## Override tokens for your brand

Redefine the tokens once and every component updates — this is the entire
theming API:

```css
:root {
  --nyx-primary: light-dark(#7c3aed, #a78bfa);
  --nyx-primary-hover: light-dark(#6d28d9, #c4b5fd);
  --nyx-primary-subtle: light-dark(#f5f3ff, #2e1065);
  --nyx-radius-md: 0.625rem; /* slightly rounder cards and buttons */
}
[data-theme="dark"] { --nyx-primary: #a78bfa; }
```

## Theme from Sass

When you compile from source, the token maps in `scss/abstracts/` are the
single source of truth. The framework's Sass functions (`map.get` wrappers)
emit the CSS custom properties above, so prefer overriding the emitted
custom properties from your own CSS — it survives framework upgrades.

## What not to override

Component-level selectors (`.nyx-btn`, `.nyx-card__body`, …) are public styling
APIs, but their internals — the exact `padding` recipe, the focus ring
geometry — are implementation details that may be refined in minor releases.
Theme through tokens; reserve selector overrides for one-off tweaks.
