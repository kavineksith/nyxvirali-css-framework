# Privacy Notice — Nyxvirali CSS

**Package:** `nyxvirali-css-framework` (display name **Nyxvirali CSS**)
**Version:** 1.0.2
**License:** MIT
**Last updated:** 2026-12-10

## Summary

Nyxvirali CSS is a **CSS and JavaScript library**. It does **not** collect, store,
transmit or process any personal data, identifiers, usage analytics, telemetry,
cookies, device fingerprints or IP addresses — not from end users of sites that
integrate it, and not from developers who build with it.

## No runtime network requests

The shipped JavaScript (`js/nyxvirali.js`, `js/position.js`) makes **no network
requests at runtime**. There is no `fetch`, no `XMLHttpRequest`, no
`navigator.sendBeacon`, no `WebSocket`, no `<img>`/pixel beacon, no
`<script>`/`<link>` injection and no `EventSource` in the runtime code. A grep
of `js/*.js` for those APIs returns zero matches.

The only asset the runtime ever loads is the framework's own stylesheet
(`dist/nyxvirali.css` or a build variant), referenced by the integrator's own
`<link>` element. That is a static file fetch performed by the browser at the
integrator's direction, not by the framework.

## Local color-mode preference

Nyxvirali CSS stores the user's **color-mode** (light / dark / system) preference in
the browser's `localStorage`, under the framework-specific key `nyxvirali-theme`.
This is a strictly local, user-controlled preference:

* It never leaves the device. No server receives it.
* It contains only one of three short strings: `"light"`, `"dark"` or
  `"system"`. It contains no personal data.
* The user can clear it at any time through their browser's site-data controls
  (e.g. "Clear browsing data → Cookies and site data"), by removing the
  `nyxvirali-theme` key in DevTools → Application → Local Storage, or by setting
  `[data-theme]` explicitly in markup (which overrides the stored preference).

No other `localStorage`, `sessionStorage`, `IndexedDB` or cookie usage exists in
the runtime.

## No runtime third-party dependencies

The runtime deliverable (`dist/*.css`, `dist/*.js`) has **zero** third-party
dependencies. There is no analytics, advertising, tracking, fingerprinting or
telemetry code — first-party or third-party — anywhere in the shipped bundle.
The framework cannot leak data it never collects.

## Build-time and test-time dependencies

The following tools run **only on the developer's machine** when building or
testing Nyxvirali CSS. They are **not** included in `dist/` and they do **not**
execute in the end user's browser:

| Tool | License | Purpose | Ships to runtime? |
| --- | --- | --- | --- |
| sass ^1.83.0 | MIT | Sass → CSS compiler | No (build only) |
| postcss ^8.4.49 | MIT | CSS transformer host | No (build only) |
| autoprefixer ^10.4.20 | MIT | PostCSS plugin — vendor prefixes | No (build only) |
| cssnano ^7.0.6 | MIT | PostCSS plugin — CSS minifier | No (build only) |
| purgecss ^6.0.0 | ISC | Unused-CSS remover | No (build only) |
| playwright ^1.65.2 | Apache-2.0 | Browser automation for tests | No (test only) |

See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for the full
dependency-attribution notice. None of these tools collect or transmit data when
used to build or test this framework; they execute locally on the developer's
machine. Playwright downloads browser binaries from Microsoft's CDN during
`npx playwright install`, which is a one-time developer action and does not
affect end users of the framework.

## Global data-protection compliance

Because the framework collects **no personal data**, the following regimes are
satisfied by design — none of their data-subject rights (access, rectification,
erasure, portability, restriction, objection) are triggered by use of the
framework itself:

* **GDPR** (EU) — Articles 6 (lawful basis), 13/14 (transparency) and 25 (data
  protection by design) are met by the zero-data-collection architecture; the
  integrating application remains the data controller for any data it chooses to
  collect.
* **UK DPA 2018 / UK GDPR** (United Kingdom) — same as above.
* **CCPA / CPRA** (California, USA) — the framework is not a "business" or
  "service provider" under the Acts because it processes no personal
  information.
* **LGPD** (Brazil) — no personal data is processed; Article 7 lawful bases
  are not engaged.
* **PIPEDA** (Canada) — no personal information is collected in the course of
  commercial activity.
* **PDPA** (Singapore) — no personal data is collected, used or disclosed.
* **POPIA** (South Africa) — no personal information is processed.
* **APPI** (Japan) — no personal information is acquired, used or provided.
* **DPDP Act 2023** (India) — no personal data is processed.

The integrating application — the website or app that links Nyxvirali CSS — is the
data controller for any data it chooses to collect, and must provide its own
privacy policy, lawful basis and data-subject request handling.

## Children's privacy

Nyxvirali CSS is a general-purpose developer tool. It is **not directed at
children** and it collects **no data from anyone**, including children under 13
(or the applicable age in the relevant jurisdiction, e.g. 16 under GDPR Article
8). COPPA, the UK Age-Appropriate Design Code and equivalent children's-privacy
regulations are not triggered because no personal data is collected.

## Contact

This framework has no data-protection officer because it processes no personal
data. Questions about this notice can be filed as a GitHub issue on the project
repository. Vulnerability reports follow the process in
[SECURITY.md](SECURITY.md) — **do not** open a public issue for security reports.
