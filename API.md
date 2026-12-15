# API Reference

Nyxvirali CSS Framework exposes a CSS layer and a small vanilla-JavaScript runtime. The authoritative
reference for classes, utilities and components is the [docs](docs/) folder; this document is
a compact index.

## CSS

### Import

```html
<link rel="stylesheet" href="dist/nyxvirali.min.css">
```

Or via Sass:

```scss
@use "nyxvirali-css-framework/scss" as *;
```

### Class prefix

All framework classes use the `nyx-` prefix (for example `.nyx-btn`, `.nyx-card`,
`.nyx-grid`, `.nyx-p-4`). Re-configure it with `$nyx-prefix` before `@use` — see
[CUSTOMIZATION.md](CUSTOMIZATION.md).

### Cascade layers

The framework declares six cascade layers in this order:

```
@layer nyxvirali.reset, nyxvirali.tokens, nyxvirali.base, nyxvirali.layout,
       nyxvirali.components, nyxvirali.utilities;
```

Your own styles sit outside these layers by default and therefore win where expected.

### Custom properties

Design tokens are exposed as `--nyx-*` custom properties on `:root` (and theme overrides):
`--nyx-primary`, `--nyx-danger`, `--nyx-radius-md`, `--nyx-fs-lg`, `--nyx-shadow-lg`,
`--nyx-duration`, `--nyx-ease`, and many more. See `scss/base/_root.scss` for the full list.

### Data attributes

Components are initialised via `data-nyxvirali-*` attributes (no JS needed for default
behaviour): `data-nyxvirali-accordion`, `data-nyxvirali-tabs`, `data-nyxvirial-dropdown`,
`data-nyxvirali-modal-open`, `data-nyxvirali-offcanvas-open`, `data-nyxvirali-carousel`,
`data-nyxvirali-tree`, `data-nyxvirali-combobox`, `data-nyxvirial-navbar`,
`data-nyxvirali-color-mode`, `data-nyxvirali-theme`, `data-nyxvirial-toast-region`, and more.

## JavaScript

### Import

```js
import Nyxvirali from 'nyxvirali-css-framework/js';
// or: import Nyxvirali from 'nyxvirali-css-framework';
```

### Global

When loaded via `<script>`, the runtime attaches `window.Nyxvirali`.

### Methods

| Method | Notes |
|---|---|
| `Nyxvirali.init(root?)` | Auto-initialise all `data-nyxvirali-*` components under `root` (default `document`) |
| `Nyxvirali.destroy(root?)` | Tear down components under `root` |
| `Nyxvirali.colorMode.set(mode)` | Set color mode (`'light'`, `'dark'`, `'auto'`) |
| `Nyxvirali.colorMode.get()` | Get the current color mode |
| `Nyxvirali.toast.show(opts)` | Show a toast |
| `Nyxvirali.version` | Runtime version string |

### Events

Components dispatch custom events on the `nyxvirali:` namespace
(for example `nyxvirali:open`, `nyxvirali:close`, `nyxvirali:slide`). Listen with
`element.addEventListener('nyxvirali:open', handler)`.

## Package exports

| Subpath | Type | Content |
|---|---|---|
| `nyxvirali-css-framework` | JS | Runtime (`js/nyxvirali.js`) |
| `nyxvirali-css-framework/scss` | Sass | Main Sass entry |
| `nyxvirali-css-framework/css` | CSS | Compiled `dist/nyxvirali.css` |
| `nyxvirali-css-framework/jit` | CSS | JIT-compiled `dist/nyxvirali.jit.css` |
| `nyxvirali-css-framework/js` | JS | Runtime |
| `nyxvirali-css-framework/position` | JS | Positioning helper |
| `nyxvirali-css-framework/plugins/typography` | Sass | Typography plugin |
| `nyxvirali-css-framework/plugins/forms` | Sass | Forms plugin |
| `nyxvirali-css-framework/plugins/container-queries` | Sass | Container-query plugin |
