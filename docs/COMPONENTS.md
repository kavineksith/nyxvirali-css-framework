---
title: Components
description: Every Nyxvirali CSS component with live examples, copy-ready markup, modifier tables and accessibility notes.
---

The component layer ships 30+ responsive, theme-aware components. All of
them are CSS-first: they render correctly with the stylesheet alone, and the
optional [JavaScript runtime](JAVASCRIPT.md) adds interaction progressively.

## Buttons

`nyx-btn` with variant, size and structure modifiers:

```html demo
<div class="nyx-stack">
  <div class="nyx-cluster">
    <button class="nyx-btn" type="button">Primary</button>
    <button class="nyx-btn nyx-btn--secondary" type="button">Secondary</button>
    <button class="nyx-btn nyx-btn--success" type="button">Success</button>
    <button class="nyx-btn nyx-btn--danger" type="button">Danger</button>
  </div>
  <div class="nyx-cluster">
    <button class="nyx-btn nyx-btn--ghost" type="button">Ghost</button>
    <button class="nyx-btn nyx-btn--outline" type="button">Outline</button>
    <button class="nyx-btn nyx-btn--sm" type="button">Small</button>
    <button class="nyx-btn nyx-btn--lg" type="button">Large</button>
    <button class="nyx-btn" type="button" disabled>Disabled</button>
  </div>
</div>
```

| Modifier | Purpose |
| --- | --- |
| `nyx-btn--secondary` `--success` `--danger` | semantic variants |
| `nyx-btn--ghost` `--outline` | low-emphasis variants |
| `nyx-btn--sm` `--lg` | sizes |
| `nyx-btn--block` | full-width |
| `nyx-btn--icon` | square icon button (44×44 target) |

Button groups join related actions:

```html demo
<div class="nyx-cluster">
  <div class="nyx-btn-group" role="group" aria-label="Segmented">
    <button class="nyx-btn nyx-btn--secondary" type="button">Day</button>
    <button class="nyx-btn nyx-btn--secondary" type="button">Week</button>
    <button class="nyx-btn nyx-btn--secondary" type="button">Month</button>
  </div>
  <div class="nyx-btn-group nyx-btn-group--vertical">
    <button class="nyx-btn nyx-btn--secondary" type="button">Row A</button>
    <button class="nyx-btn nyx-btn--secondary" type="button">Row B</button>
  </div>
</div>
```

## Badges, chips and avatars

```html demo
<div class="nyx-stack">
  <div class="nyx-cluster">
    <span class="nyx-badge">Default</span>
    <span class="nyx-badge nyx-badge--primary">Primary</span>
    <span class="nyx-badge nyx-badge--success">Success</span>
    <span class="nyx-badge nyx-badge--warning">Warning</span>
    <span class="nyx-badge nyx-badge--danger">Danger</span>
    <span class="nyx-badge nyx-badge--info">Info</span>
    <span class="nyx-badge nyx-badge--outline">Outline</span>
  </div>
  <div class="nyx-cluster">
    <span class="nyx-chip">Basic <button class="nyx-chip__remove" aria-label="Remove">×</button></span>
    <span class="nyx-chip nyx-chip--primary">Primary <button class="nyx-chip__remove" aria-label="Remove">×</button></span>
    <span class="nyx-chip nyx-chip--success">OK <button class="nyx-chip__remove" aria-label="Remove">×</button></span>
  </div>
  <div class="nyx-cluster">
    <span class="nyx-avatar">AK</span>
    <span class="nyx-avatar nyx-avatar--square">JD</span>
    <span class="nyx-avatar nyx-avatar--sm">S</span>
    <span class="nyx-avatar nyx-avatar--lg">ML</span>
    <span class="nyx-avatar-group">
      <span class="nyx-avatar">A</span><span class="nyx-avatar">B</span><span class="nyx-avatar">C</span><span class="nyx-avatar">+9</span>
    </span>
  </div>
</div>
```

Avatars support `--sm` `--lg` `--xl` sizes, `--square`, and an
`nyx-avatar__status` indicator element.

## Cards

The workhorse surface — header, body, footer and title slots:

```html demo flow
<article class="nyx-card" style="max-width: 24rem">
  <div class="nyx-card__header nyx-fw-bold">Card title</div>
  <div class="nyx-card__body nyx-stack">
    <h3 class="nyx-card__title">Deploy summary</h3>
    <p class="nyx-card__text nyx-text-muted">Every component reads from the same design tokens — retheme once, everywhere follows.</p>
    <div class="nyx-cluster">
      <button class="nyx-btn nyx-btn--sm" type="button">Details</button>
      <button class="nyx-btn nyx-btn--sm nyx-btn--secondary" type="button">Dismiss</button>
    </div>
  </div>
  <div class="nyx-card__footer nyx-text-subtle nyx-fs-xs">Updated 3 minutes ago</div>
</article>
```

Add `nyx-card--hoverable` for lift-on-hover interactive cards.

## Alerts and callouts

```html demo flow
<div class="nyx-stack">
  <div class="nyx-alert"><div class="nyx-alert__body">A neutral informational message.</div></div>
  <div class="nyx-alert nyx-alert--success"><div class="nyx-alert__body">Saved successfully.</div><button class="nyx-alert__close" data-nyxvirali-dismiss aria-label="Dismiss">×</button></div>
  <div class="nyx-alert nyx-alert--warning"><div class="nyx-alert__body">Storage is almost full.</div></div>
  <div class="nyx-alert nyx-alert--danger"><div class="nyx-alert__body">Connection lost.</div></div>
</div>
```

`data-nyxvirali-dismiss` wires the close button with the JS runtime; variants are
`--success` `--warning` `--danger` `--info`.

## Progress, spinners and skeletons

```html demo flow
<div class="nyx-stack">
  <div class="nyx-progress" role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100"><span style="--nyx-progress: 45%"></span></div>
  <div class="nyx-progress nyx-progress--success"><span style="--nyx-progress: 80%"></span></div>
  <div class="nyx-progress nyx-progress--sm nyx-progress--danger"><span style="--nyx-progress: 25%"></span></div>
  <div class="nyx-cluster">
    <span class="nyx-spinner nyx-spinner--sm" role="status" aria-label="Loading"></span>
    <span class="nyx-spinner" role="status" aria-label="Loading"></span>
    <span class="nyx-spinner nyx-spinner--lg" role="status" aria-label="Loading"></span>
  </div>
  <div class="nyx-stack">
    <span class="nyx-skeleton nyx-skeleton--title"></span>
    <span class="nyx-skeleton nyx-skeleton--text"></span>
    <span class="nyx-skeleton nyx-skeleton--text" style="width: 80%"></span>
  </div>
</div>
```

Progress variants: `--sm` `--lg` sizes, `--success` `--warning` `--danger`
colors, `--indeterminate` for unknown durations. Skeletons come in `--title`,
`--text`, `--circle` and `--sm/md/lg`.

## Tables

```html demo flow
<div class="nyx-table-wrap">
  <table class="nyx-table nyx-table--striped">
    <caption>Deploy frequency</caption>
    <thead><tr><th aria-sort="descending">Service</th><th>Deploys</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>api-gateway</td><td>128</td><td><span class="nyx-badge nyx-badge--success">live</span></td></tr>
      <tr><td>web-app</td><td>96</td><td><span class="nyx-badge nyx-badge--success">live</span></td></tr>
      <tr><td>worker</td><td>12</td><td><span class="nyx-badge nyx-badge--warning">canary</span></td></tr>
    </tbody>
  </table>
</div>
```

`nyx-table--striped` and `nyx-table--compact` adjust density; always wrap tables
in `nyx-table-wrap` for horizontal overflow on small screens.

## Navigation

### Nav links

```html demo
<nav aria-label="Sections">
  <ul class="nyx-nav nyx-nav--underline">
    <li class="nyx-nav__item"><a class="nyx-nav__link is-active" href="#">Overview</a></li>
    <li class="nyx-nav__item"><a class="nyx-nav__link" href="#">Reports</a></li>
    <li class="nyx-nav__item"><a class="nyx-nav__link" href="#">Settings</a></li>
  </ul>
</nav>
```

Variants: `nyx-nav--underline`, `nyx-nav--pills`, `nyx-nav--filled`,
`nyx-nav--vertical`. Mark the current link with `is-active`.

### Navbar

```html demo flow
<header class="nyx-navbar">
  <span class="nyx-navbar__brand">Nyxvirali</span>
  <button class="nyx-navbar__toggle" aria-expanded="false" aria-controls="nav-demo" aria-label="Toggle navigation">☰</button>
  <nav class="nyx-navbar__menu" id="nav-demo">
    <a class="nyx-navbar__link is-active" href="#">Dashboard</a>
    <a class="nyx-navbar__link" href="#">Reports</a>
    <a class="nyx-navbar__link" href="#">Settings</a>
  </nav>
</header>
```

With the JS runtime, `nyx-navbar` becomes a responsive collapsing navbar — the
toggle appears under the `--nyx-navbar-break` width and manages
`aria-expanded` for you.

### Breadcrumbs and pagination

```html demo flow
<nav aria-label="Trail"><ol class="nyx-breadcrumb">
  <li class="nyx-breadcrumb__item"><a class="nyx-breadcrumb__link" href="#">Home</a></li>
  <li class="nyx-breadcrumb__item"><a class="nyx-breadcrumb__link" href="#">Library</a></li>
  <li class="nyx-breadcrumb__item" aria-current="page">Data</li>
</ol></nav>
<nav aria-label="Pages"><ul class="nyx-pagination">
  <li><a class="nyx-pagination__link" href="#">Prev</a></li>
  <li><a class="nyx-pagination__link" href="#">1</a></li>
  <li><a class="nyx-pagination__link" aria-current="page" href="#">2</a></li>
  <li><a class="nyx-pagination__link" href="#">3</a></li>
  <li><a class="nyx-pagination__link" aria-disabled="true" href="#">Next</a></li>
</ul></nav>
```

### List

```html demo
<ul class="nyx-list" style="max-width: 16rem">
  <li class="nyx-list__item nyx-list__item--active">Dashboard</li>
  <li class="nyx-list__item">Analytics</li>
  <li class="nyx-list__item nyx-list__item--disabled">Billing (locked)</li>
</ul>
```

`nyx-list--flush` removes padding; `nyx-list--action` styles hoverable rows.

## Tabs

Tabs use real ARIA wiring; the runtime manages selection, keyboard arrows and
panel visibility:

```html demo flow
<div data-nyxvirali-tabs>
  <div class="nyx-tabs" role="tablist" aria-label="Example tabs">
    <button class="nyx-tabs__tab" data-nyxvirali-tab aria-selected="true" aria-controls="tabs-panel-a" type="button">Overview</button>
    <button class="nyx-tabs__tab" data-nyxvirali-tab aria-controls="tabs-panel-b" type="button">Usage</button>
    <button class="nyx-tabs__tab" data-nyxvirali-tab aria-controls="tabs-panel-c" type="button">API</button>
  </div>
  <div id="tabs-panel-a" class="nyx-tabs__panel" data-nyxvirali-tab-panel><p>Overview panel content.</p></div>
  <div id="tabs-panel-b" class="nyx-tabs__panel" data-nyxvirali-tab-panel hidden><p>Usage panel content.</p></div>
  <div id="tabs-panel-c" class="nyx-tabs__panel" data-nyxvirali-tab-panel hidden><p>API panel content.</p></div>
</div>
```

`nyx-tabs--pills` restyles the tab strip.

## Accordion

Built on native `<details>` — works with zero JavaScript:

```html demo flow
<div class="nyx-accordion" data-nyxvirali-accordion>
  <details open>
    <summary class="nyx-accordion__trigger">What is Nyxvirali CSS?</summary>
    <div class="nyx-accordion__panel">A modular Sass + utility framework.</div>
  </details>
  <details>
    <summary class="nyx-accordion__trigger">Is it accessible?</summary>
    <div class="nyx-accordion__panel">Keyboard and screen-reader friendly by default.</div>
  </details>
</div>
```

## Dropdown

```html demo flow
<div class="nyx-dropdown" data-nyxvirali-dropdown>
  <button class="nyx-btn nyx-btn--secondary" data-nyxvirali-dropdown-trigger data-nyxvirali-placement="bottom-start" type="button">Actions ▾</button>
  <ul class="nyx-dropdown__menu" data-nyxvirali-dropdown-menu hidden>
    <li><button class="nyx-dropdown__item" type="button">Duplicate</button></li>
    <li><button class="nyx-dropdown__item" type="button">Archive</button></li>
    <li><hr class="nyx-dropdown__divider"></li>
    <li><button class="nyx-dropdown__item nyx-dropdown__item--danger" type="button">Delete</button></li>
  </ul>
</div>
```

The runtime positions the menu with `data-nyxvirali-placement`
(`top`, `top-start`, `top-end`, `bottom`, `bottom-start`, `bottom-end`,
`left*`, `right*` — logical variants map to `start`/`end`), handles focus,
type-ahead, Escape and outside-click dismissal.

## Combobox

An accessible filter list:

```html demo flow
<div class="nyx-combobox" data-nyxvirali-combobox>
  <input class="nyx-input" data-nyxvirali-combobox-input placeholder="Pick a framework…" aria-label="Framework">
  <ul class="nyx-combobox__list" data-nyxvirali-combobox-list hidden>
    <li class="nyx-combobox__option" data-nyxvirali-combobox-option>Nyxvirali</li>
    <li class="nyx-combobox__option" data-nyxvirali-combobox-option>Nyxvirali</li>
    <li class="nyx-combobox__option" data-nyxvirali-combobox-option>Tailwind</li>
  </ul>
</div>
```

## Modal and offcanvas

Overlays use the **native `<dialog>` element** — focus trapping and Escape
handling come from the platform:

```html demo flow
<div class="nyx-cluster">
  <button class="nyx-btn" data-nyxvirali-modal-open="nx-modal" type="button">Open modal</button>
  <button class="nyx-btn nyx-btn--secondary" data-nyxvirali-offcanvas-open="nx-offcanvas" type="button">Open offcanvas</button>
</div>
<dialog class="nyx-modal" id="nx-modal">
  <div class="nyx-modal__header"><h2 class="nyx-modal__title">Confirm</h2><button class="nyx-close" data-nyxvirali-modal-close aria-label="Close"></button></div>
  <div class="nyx-modal__body"><p>Native dialog element, focus trap and Esc handling included.</p></div>
  <div class="nyx-modal__footer"><button class="nyx-btn nyx-btn--secondary" data-nyxvirali-modal-close type="button">Cancel</button><button class="nyx-btn" data-nyxvirali-modal-close data-return-value="ok" type="button">Confirm</button></div>
</dialog>
<dialog class="nyx-offcanvas" id="nx-offcanvas" data-nyxvirali-offcanvas>
  <div class="nyx-offcanvas__header"><h2 class="nyx-modal__title">Offcanvas</h2><button class="nyx-close" data-nyxvirali-offcanvas-close aria-label="Close"></button></div>
  <div class="nyx-offcanvas__body nyx-stack"><p>Slides in from the inline start.</p><button class="nyx-btn" data-nyxvirali-offcanvas-close type="button">Done</button></div>
</dialog>
```

Sizes: `nyx-modal--sm`, `nyx-modal--lg`, `nyx-modal--fullscreen`. Offcanvas sides:
`nyx-offcanvas--end`, `nyx-offcanvas--bottom`.

## Toasts

```html demo
<div class="nyx-cluster">
  <button class="nyx-btn" id="nx-toast-ok" type="button">Toast (success)</button>
  <button class="nyx-btn nyx-btn--secondary" id="nx-toast-err" type="button">Toast (danger)</button>
</div>
<script type="module">
  import { toast } from "./assets/fw/nyxvirali.js";
  document.getElementById("nx-toast-ok").addEventListener("click", () => toast("Saved successfully.", { variant: "success" }));
  document.getElementById("nx-toast-err").addEventListener("click", () => toast("Deployment failed.", { variant: "danger", duration: 8000 }));
</script>
```

`toast(message, { variant, duration })` renders into a `nyx-toast-region`,
announces politely to screen readers and auto-dismisses. Variants: `success`
`warning` `danger` `info`.

## Tooltip, popover, tree and carousel

```html demo flow
<div class="nyx-cluster">
  <button class="nyx-btn nyx-btn--ghost" data-tooltip="I am a tooltip" type="button">Hover me</button>
</div>
```

Tooltips are CSS-only (`data-tooltip` attribute). Popovers, trees and
carousels follow the same `data-nyxvirali-*` pattern — see the
[JavaScript page](JAVASCRIPT.md) for their full markup and API.
