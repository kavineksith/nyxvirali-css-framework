# Browser Support

Nyxvirali CSS Framework targets modern evergreen browsers.

## Supported browsers

- Chrome / Edge ≥ 110 (Chromium-based)
- Firefox ≥ 115
- Safari ≥ 16
- Mobile Safari (iOS) ≥ 16
- Chrome for Android ≥ 110

## Required web platform features

- CSS custom properties (`--var`)
- CSS cascade layers (`@layer`)
- CSS `grid`, `flexbox`, `clamp()`, `min()` / `max()`
- CSS container queries (for the container-queries plugin)
- `dialog` element (for modal components, with a fallback)
- `IntersectionObserver` (for scrollspy)
- `ResizeObserver` (for responsive components)
- `matchMedia` and `prefers-reduced-motion` / `prefers-color-scheme`
- ES2020+ syntax in the runtime

The framework does not ship a polyfill bundle. Browsers without cascade-layer support will
still render the rules (layers are gracefully ignored), but specificity ordering will differ.

## Build-time

The build (`scripts/build.mjs`) requires Node ≥ 18.18 and Sass ≥ 1.79 (declared as a peer
dependency). Autoprefixer and cssnano run over the compiled CSS.

## Not supported

- Internet Explorer (any version)
- Legacy non-evergreen browsers without CSS custom properties

If you need to support older browsers, transpile and prefix the compiled CSS yourself; no
support is provided for legacy environments.
