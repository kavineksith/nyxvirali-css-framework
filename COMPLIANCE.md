# Compliance Matrix — Nyxvirali CSS

**Package:** `nyxvirali-css-framework` (display name **Nyxvirali CSS**)
**Version:** 1.0.2
**License:** MIT
**Last updated:** 2026-12-10

This document maps Nyxvirali CSS against the regulatory and standards regimes that
an integrator may need to certify against. The framework is a general-purpose
CSS/JS developer tool; it is designed so that **integrating it cannot, by
itself, make a site non-compliant** with any of the regimes below.

## Accessibility

**Conformance target:** WCAG 2.2 Level AA.

Nyxvirali CSS is engineered against the four WCAG principles — perceivable,
operable, understandable, robust — with the following concrete guarantees:

* **Color contrast.** Every text token, control state and focus indicator in
  both the light and dark token sets is computed to meet WCAG 1.4.3 (≥ 4.5:1
  for normal text, ≥ 3:1 for large text) and 1.4.11 (≥ 3:1 for UI components
  and focus indicators). The `scripts/contrast-audit.mjs` script verifies 32
  contrast pairs automatically.
* **Keyboard navigation.** Every interactive component (modal, dropdown, tabs,
  accordion, offcanvas, popover, combobox, tree, carousel, color-mode) is fully
  operable from the keyboard. Focus is trapped inside modal/offcanvas dialogs
  (`trapFocus`), restored to the invoking element on close, and visible via a
  `:focus-visible` ring (2px outline with 2px offset, preserved under
  forced-colors mode).
* **Semantic HTML and ARIA.** Components use native semantics first
  (`<dialog>`, `<details>`, `<button>`, `<a>`, `<nav>`, `<main>`) and ARIA only
  where native semantics are insufficient (`aria-expanded`, `aria-selected`,
  `aria-current`, `aria-activedescendant`, `role="tree"`, etc.).
* **Reduced motion.** `@media (prefers-reduced-motion: reduce)` is honored via
  the `nyx-motion-reduce` mixin: transitions collapse to 0ms, animations are
  disabled, scroll-snap/scroll-behavior fall back to instant.
* **Forced colors.** `@media (forced-colors: active)` preserves outlines
  (`outline-color: Highlight`) and renders visible borders on form controls so
  the UI remains legible in Windows High Contrast mode.
* **Touch targets.** Interactive controls meet a minimum 2.75rem (44px at the
  16px default) touch target on coarse pointers via `@media (pointer: coarse)`.
  The `$nyx-touch-target` token is itself a fluid `clamp()` so the minimum scales
  with the user's root font size.
* **Respects the user's font-size preference.** The root is `font-size: 100%`;
  all sizing is `rem`/`em`/`clamp()`, and all breakpoints are `em`-based, so a
  user who raises their browser default font size gets proportionally larger
  text, spacing and controls and hits the mobile layout at the correct window
  width (WCAG 1.4.4 Text Resize, 1.4.10 Reflow).

**Transitive recognition.** The following standards all reference WCAG 2.x AA
and are therefore met by transitivity when Nyxvirali CSS is integrated into a
conformant page:

* **Section 508** (United States, 36 CFR §1194 / ETS) — references WCAG 2.0 AA;
  Nyxvirali CSS meets WCAG 2.2 AA which is a superset.
* **EN 301 549 v3.2.1** (European Union, public-sector procurement) —
  references WCAG 2.1 AA; met by transitivity.
* **AODA** (Accessibility for Ontarians with Disabilities Act, Ontario) —
  references WCAG 2.0 AA.
* **Accessible Ireland / UK public sector** (Ireland's statutory instrument,
  UK GDS) — reference WCAG 2.1 AA.
* **BITV 2.0** (Germany, Barrierefreie-Informationstechnik-Verordnung) —
  references WCAG 2.0 AA.
* **RGAA** (France, Référentiel Général d'Amélioration de l'Accessibilité) —
  references WCAG 2.1 AA.

See [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) for the component-by-
component accessibility reference.

## Data protection

See [PRIVACY.md](PRIVACY.md) for the full notice. In summary:

* Nyxvirali CSS collects, stores, transmits and processes **no personal data**.
* Therefore GDPR Article 6 (lawful basis) is not triggered; Article 13/14
  (transparency) is satisfied by the integrator's own privacy policy; and
  Article 25 (data protection by design) is met by the framework's
  zero-data-collection architecture — there is nothing to protect because there
  is nothing collected.
* The same logic holds for UK GDPR/DPA 2018, CCPA/CPRA, LGPD, PIPEDA, PDPA
  (Singapore), POPIA, APPI, and the DPDP Act 2023 (India).

The integrating application remains the data controller for any data it
collects.

## Consumer protection and e-commerce

Nyxvirali CSS is a **developer tool**, not a consumer product. It is not sold to
end users and is not a "good" or "service" in the consumer-protection sense
(UCC, EU Consumer Rights Directive, etc.). Where it is integrated into an
e-commerce site, it affects only the **presentation layer** (layout,
typography, controls) and does not influence pricing, checkout logic, payment
processing, contract formation or order fulfilment. Consumer-protection
obligations attached to the sale (clear pricing, right of withdrawal,
guarantees) remain entirely with the integrating merchant.

## Right-to-left languages

Nyxvirali CSS ships full RTL support via CSS **logical properties** —
`margin-inline`, `padding-inline`, `inset-inline`, `border-inline-*`,
`border-block-*`, `border-start-*-radius`, `border-end-*-radius`,
`padding-block-start`, etc. Setting `dir="rtl"` (or `dir="rtl"` on
`<html>`) reflows every component correctly with no override sheet.

The optional `dist/nyxvirali.rtl.css` add-on flips the few directional affordances
that are intentionally physical (carousel chevrons, off-canvas slide
direction, the decorative select chevron) so they read naturally in RTL.

Verified RTL scripts: **Arabic**, **Hebrew**, **Persian (Farsi)**, **Urdu**.
Layout direction is driven by the document, not by locale detection — the
framework ships no locale-aware formatter and makes no LTR assumption.

## Internationalization

* **Character encoding:** UTF-8 throughout the source, the compiled CSS, and
  the JS runtime. The framework renders correctly for any Unicode content.
* **No hardcoded locale strings in runtime JS.** The runtime contains no
  user-facing display strings that would need translation — labels, messages
  and content are supplied by the integrator's markup. The only literal text
  the framework emits is the `×` close glyph and the `▲` / `▼` sort
  indicators, which are direction-neutral symbols.
* **Date and number formatting** is left entirely to the integrator. The
  framework ships no locale-aware date/number/currency formatter; the
  `nyx-datepicker` component uses the native `<input type="date">` /
  `<input type="datetime-local">` controls, which the browser localizes
  according to the user's locale settings.

## Open-source license

Nyxvirali CSS is released under the **MIT License** (see [LICENSE](LICENSE)). MIT
permits commercial use, modification, distribution, sublicensing and private
use, with no copyleft obligation. The only requirement is retention of the
copyright and permission notice. The framework is compatible with proprietary,
open-source, and mixed-licensed integrations.

## Export control

Nyxvirali CSS consists of general-purpose CSS and JavaScript source code. It
contains **no cryptographic functionality** — no encryption, no key generation,
no authentication protocols, no signature verification. It is therefore:

* **EAR99** under the US Export Administration Regulations — not subject to
  specific export controls.
* **Not listed** on the EU Dual-Use Regulation (Annex I) — not a dual-use
  item.
* Not subject to encryption-only (5D002) controls because it performs no
  cryptographic function.

There are no restrictions on the international distribution of the source or
compiled artifacts beyond the integrator's own obligations for their
application.

## AI disclosure

This release (v1.0.2) was hardened with **AI assistance** for the CSS token
refactor (converting font-size, breakpoint and spacing tokens to fluid
`clamp()`/`em`/`rem` values), the compliance documentation set, and the
comprehensive `demo/index.html`. All changes were reviewed by the maintainer
against the hardening specification, the build was verified to compile cleanly,
and the SPEC §6 verification checklist was run before tagging. No AI model has
access to the maintainer's credentials, signing keys or release pipeline; the
release was cut and signed by the maintainer.
