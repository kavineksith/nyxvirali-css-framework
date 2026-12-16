# Privacy Policy

Nyxvirali CSS Framework is a CSS and JavaScript UI framework. It does **not** collect, store, transmit or
share any personal data.

## Data handling

- The framework ships CSS and a small vanilla-JavaScript runtime (`js/nyxvirali.js`) that
  enhances components in the browser (accordions, dropdowns, modals, tabs, toasts, etc.).
- The runtime stores only UI state the user directly controls — for example the chosen color
  mode in `localStorage` under a `nyxvirali-theme` key when the integrator opts into the
  color-mode toggle. No personal data is stored.
- It makes no network requests. The distributed files contain no telemetry, no analytics, no
  fetch/XHR calls.
- It reads no personal or sensitive data from the user, the device or the network.

## Responsibilities of integrators

If you embed Nyxvirali CSS Framework in a page that itself collects data, your page's privacy policy governs
that data — the framework does not interact with it. Review the components you enable (for
example, the color-mode toggle writes to `localStorage`) and disclose that behaviour in your
own privacy policy if required.

## Build-time tooling

The build (`scripts/build.mjs`) runs Sass, PostCSS, Autoprefixer and cssnano on the
maintainer's machine. These tools do not run in the browser and do not touch end-user data.

## Contact

This is a single-maintainer project maintained by Kavin Eksith (@kavineksith). For privacy
questions, open a [GitHub issue](https://github.com/kavineksith/nyxvirali-css-framework/issues). For
security-sensitive matters, use [private reporting](SECURITY.md).
