# Security Policy — Nyxvirali CSS

**Package:** `nyxvirali-css-framework` (display name **Nyxvirali CSS**)
**Version:** 1.0.2
**Last updated:** 2026-12-10

## Supported versions

Nyxvirali CSS is a manually-distributed framework (no npm registry publish). The
**current minor line** receives security fixes. Older minors are supported on a
best-effort basis; integrators are encouraged to track the latest patch.

| Version | Supported |
| --- | --- |
| 1.0.x (current) | Yes — security and bug fixes |
| < 1.0 | No — upgrade to the current minor |

## Reporting a vulnerability

**Do not open a public GitHub issue** for a suspected vulnerability.

File the report privately through the project's source-control host's
security advisory channel. On GitHub, use the repository's "Security
Advisories" feature (Security → Advisories → "Report a vulnerability"); on
GitLab, use Reports → Vulnerability. If the maintainer has published a
dedicated security email, it is listed in the project's README and may be used
instead. No dedicated inbox needs to be set up for the advisory channel to
work.

Please include:

* The affected file(s) (`dist/*.css`, `js/*.js`, build scripts or docs).
* A minimal reproduction (HTML markup, the framework version, and the
  browser/OS where the issue occurs).
* The impact you observed and any user-facing consequences.

## Response SLA

| Stage | Target |
| --- | --- |
| Acknowledgement of receipt | within **72 hours** |
| Initial assessment / triage | within **7 days** |
| Fix or mitigation | within **30 days** (severity-dependent; critical issues faster) |
| Coordinated public disclosure | after a fix is released, or after 90 days if no fix is viable |

The maintainer will keep the reporter informed at each stage and will credit
reporters in the release notes / CHANGELOG unless they prefer to remain
anonymous.

## Scope

**In scope:**

* The shipped runtime CSS (`dist/*.css`) and JavaScript (`js/*.js`).
* The Sass source (`scss/**`) when a defect in the source produces an
  incorrect, insecure or inaccessible compiled output.
* The build scripts (`scripts/*.mjs`) and configuration
  (`postcss.config.cjs`, `purgecss.config.cjs`, `nyxvirali.config.mjs`) when a
  defect could produce a compromised or incorrect `dist/` artifact.
* The documentation (`docs/`, `README.md`, compliance docs) when a defect
  could mislead an integrator into an insecure integration.

**Out of scope:**

* Integrating applications — the website or app that links Nyxvirali CSS is
  responsible for its own security posture, CSP, input validation and
  data handling.
* Third-party dependencies used **only at build or test time** (sass, postcss,
  autoprefixer, cssnano, purgecss, playwright). These do not ship to the end
  user. Report vulnerabilities in those tools to their upstream maintainers.
* Vulnerabilities requiring a compromised host, a malicious browser extension,
  or physical access to the user's device.

## Security properties the framework guarantees

Nyxvirali CSS is designed to be safe to include on any page, including those with a
strict Content-Security-Policy. The runtime code has been grepped and verified:

* **No `eval`.** There is no `eval(` anywhere in `js/*.js`.
* **No `new Function()`.** There is no dynamic function constructor.
* **No `innerHTML` of attacker-controlled strings.** The runtime does not use
  `innerHTML` at all. All DOM structure is built with the DOM API
  (`document.createElement`, `element.append`, `setAttribute`); all text is set
  with `textContent`, which is not parsed as HTML. User input is therefore never
  interpreted as markup — there is no path to script or DOM injection through
  the framework.
* **No dynamic `<script>` or `<link>` injection.** The runtime never injects a
  `<script>`, `<link>`, `<iframe>`, `<img>` or `<style>` element.
* **No runtime network requests.** No `fetch`, `XMLHttpRequest`,
  `navigator.sendBeacon`, `WebSocket` or `EventSource`. (See
  [PRIVACY.md](PRIVACY.md).)
* **CSP-compatible.** The framework works under
  `script-src 'self'; style-src 'self'` (or `'unsafe-inline'` for styles only if
  the integrator uses inline `style` attributes, which the framework itself
  does not require). No inline event handlers (`onclick=…`) are emitted by the
  framework — all listeners are attached via `addEventListener` in the JS
  module. No `'unsafe-eval'` is required.
* **Delegated event listeners.** Each interactive component attaches one
  delegated listener on its root element rather than per-child listeners; this
  keeps the surface area small and the teardown deterministic.
* **Disposable controllers.** Every component controller can be torn down with
  `dispose(root)` / `disposeComponent(el, type)` — no global state, no leaked
  listeners, no orphaned DOM references. Safe for SPA route changes.

## Supply chain

Nyxvirali CSS is **distributed manually** as a self-contained archive. It is **not**
published to the npm registry (the `nyxvirali-css-framework` package name is reserved for
the project's identity, but distribution is via the release archive). The
maintainer is responsible for:

* Verifying the integrity of every `dist/` artifact before tagging a release
  (build from a clean checkout, diff against the previous release's expected
  output).
* Pinning build-tool versions (the `devDependencies` ranges in `package.json`
  are caret ranges; the maintainer resolves them to exact versions in the
  release environment and records the resolved versions in the release notes).
* Not shipping `node_modules/` — only `dist/`, `js/`, `scss/`, `packages/`,
  `docs/`, and the root files.

Integrators who download the archive should verify the release checksum
(published in the release notes) before deploying.

## Disclosure policy

We follow **coordinated disclosure**: reports are kept private until a fix is
available, after which the vulnerability and its fix are documented in
`CHANGELOG.md` with a CVE identifier if one is assigned. We do not publicly
disclose an unpatched vulnerability except where the reporter has agreed or
where the 90-day deadline has elapsed with no viable fix and users need
mitigation guidance.
