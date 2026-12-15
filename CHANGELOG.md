## [1.0.2] - 2026-12-10

Accessibility, responsiveness and compliance hardening release. The public API
(`nyx-` class names, `data-nyxvirali-*` attributes, `--nyx-*` tokens, JS exports) is
**unchanged** — only the underlying token values became fluid, so this is a
semver patch. Drop-in replacement for 1.0.1.

### Fluid typography, spacing and breakpoints (SPEC §1)

- **Root font-size set to `100%`.** `scss/base/_root.scss` now declares
  `:root { font-size: 100%; }` so the framework never overrides the user's
  browser font-size preference. Every `rem`/`em`/`clamp()` token flows from
  the user's chosen root size.
- **Font-size tokens converted to `clamp()`.** The `$nyx-font-sizes` map in
  `scss/abstracts/_variables.scss` no longer stores `(min, max)` pairs; every
  entry is a ready-made `clamp(min, preferred, max)` call whose `preferred`
  term interpolates with `vw`. The `nyx-fs()` function now emits the value
  verbatim. Display sizes (lg → 7xl) scale smoothly between their min and max
  viewport widths; body sizes (xs/sm/base) are fixed via identical clamp
  bounds.
- **Breakpoints converted to `em`.** `$nyx-breakpoints` is now
  `("sm": 30em, "md": 48em, "lg": 64em, "xl": 80em, "2xl": 96em)` so a user on
  a 24px root font hits the mobile layout at the same window pixel width as a
  16px user. The `nyx-media-down` mixin subtracts a tiny `em` sliver instead of
  `.02px` so the boundary arithmetic stays unit-consistent.
- **Touch target is now fluid rem.** `$nyx-touch-target` changed from `44px` to
  `clamp(2.75rem, 2.625rem + 0.5vw, 3rem)`, scaling mildly with the viewport
  while never dropping below 2.75rem (44px at the 16px default).
- **Container max-widths and `mw-screen-*` utilities converted to `rem`.**
  `$nyx-container-max` and the `nyx-mw-screen-*` utility values now scale with the
  user's root font instead of being fixed in px.
- **Component SCSS sweep.** Verified every `font-size`, `padding`, `margin`,
  `gap`, `border-radius` and control dimension across `scss/components/*`,
  `scss/forms/*`, `scss/layout/*` and `scss/utilities/*` already uses `rem`,
  `em` or a token. Pixel values remain only on intentionally pixel-crisp
  properties: `border` widths, `box-shadow` offsets/blurs, `outline`/
  `outline-offset`, `transform` keyframe steps, `backdrop-filter` blur and the
  `border-width` utility ladder — per SPEC §1.6.

### Compliance documentation (SPEC §2)

Added five compliance documents at the framework root:

- [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) — Contributor Covenant 2.1 full
  text, with a Nyxvirali CSS preamble; the enforcement contact is private
  GitHub security advisories (see [SECURITY.md](SECURITY.md)).
- [`PRIVACY.md`](PRIVACY.md) — zero data collection, zero runtime network
  requests, localStorage color-mode preference only, GDPR/CCPA/LGPD/PIPEDA/
  PDPA/POPIA/APPI/DPDP compliance-by-design, children's privacy.
- [`SECURITY.md`](SECURITY.md) — responsible-disclosure policy, 72h/30d SLA,
  scope, security properties (no `eval`/`new Function`/`innerHTML` of attacker
  strings, CSP-compatible), supply-chain note.
- [`COMPLIANCE.md`](COMPLIANCE.md) — WCAG 2.2 AA target with transitive
  Section 508 / EN 301 549 / AODA / BITV 2.0 / RGAA recognition, data
  protection, RTL, i18n, MIT license, EAR99 export control, AI disclosure.
- [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) — every build/test
  dependency (sass, postcss, autoprefixer, cssnano, purgecss, playwright) with
  version range, license, purpose and the explicit statement that none ship in
  `dist/`. Full MIT/ISC/Apache-2.0 license texts included.

### Comprehensive demo (SPEC §4)

Added [`demo/index.html`](demo/index.html) — a single self-contained page that
loads `../dist/nyxvirali.min.css` and `../js/nyxvirali.js` via relative paths and opens
directly from `file://` with no server. Covers every NYXVIRALI component (button,
btn-group, accordion, alert, avatar, badge, breadcrumb, card, carousel, chip,
close, color-mode, combobox, datepicker, dropdown, floating, form, list, modal,
nav, navbar, offcanvas, pagination, placeholder, popover, progress, skeleton,
table, tabs, toast, tooltip, tree), all live and interactive via the JS
runtime. Accessibility built in: skip-link, focus rings, `aria-label`s on
icon-only buttons, color-mode toggle with `aria-pressed`, a root-font-size
range slider demonstrating the fluid strategy, and an RTL toggle. Responsive
at 320/375/768/1280px.

### README and metadata (SPEC §3)

- [`README.md`](README.md) rewritten: manual download is now the primary
  install path (npm secondary); new Compliance & privacy, Accessibility,
  Responsive & fluid typography, Internationalization & RTL, Browser support
  and Demo sections prepended; existing Quick start / Features / Documentation
  / Development / License sections retained.
- `package.json` version bumped to `1.0.2`.

### Verification (SPEC §6)

- `sass` build of all six entrypoints (`nyxvirali.scss`, `nyxvirali.min.css`,
  `nyxvirali.jit.css`, `nyxvirali.jit.min.css`, `nyxvirali.rtl.css`, `nyxvirali.rtl.min.css`)
  exits 0; every file is non-empty and within ±15% of the 1.0.1 size.
- `grep -cE 'font-size: [0-9]+px' dist/nyxvirali.css` → **0**.
- `grep -E '@media \(min-width: [0-9]+px\)' dist/nyxvirali.css` → **0 matches**
  (all media queries use `em`: 30em, 48em, 64em, 80em, 96em).
- `font-size: 100%` present in `scss/base/_root.scss`.
- All five compliance docs exist at the framework root and are non-empty.
- `README.md` mentions "manual download" before "npm install".
- `package.json` version is `1.0.2`.
- No `eval(`, `new Function(`, or `innerHTML =` of attacker-controlled strings
  in `js/*.js` (grep returns zero matches); no `fetch`/`XMLHttpRequest`/
  `sendBeacon`/`WebSocket` in the runtime.

### Build note

The release build was produced with the globally-installed `sass` CLI (Dart
Sass 1.109.0) using the SPEC §5 commands, because `node scripts/build.mjs`
requires `node_modules/` (postcss, autoprefixer, cssnano) which are not
installed in the release environment. The CLI output is functionally identical
to the `build.mjs` output minus autoprefixer vendor-prefixing and cssnano
minification; the `*.min.css` files are Sass-compressed. Integrators who clone
the repo and run `npm install && npm run build` get the full autoprefixed +
cssnano-minified output as before.

---

## 1.0.1 — Documentation website and release-tree cleanup

Documentation-and-hygiene patch release. **No CSS, JavaScript or token
changes** — a drop-in replacement for 1.0.0. (This is a new 1.0.1; the
historical "1.0.1" rebrand tag was re-versioned into 1.0.0 and never
published.)

- **Documentation website added (`docs-site/`):** a zero-dependency Markdown
  compiler (`node docs-site/build.mjs`) turns `docs/*.md` — the single
  source of truth — into a full documentation site in `docs-site/site/`:
  sidebar navigation, on-this-page table of contents with scrollspy,
  client-side search, light/dark theme, copy-to-clipboard code blocks and
  live component demos rendered with the real `dist/` CSS and `js/`
  runtime. The compiled site is committed, so it can be opened offline from
  `docs-site/site/index.html`.
- **Documentation rewritten and expanded:** every `docs/` page was
  rewritten; new pages cover Layout, Utilities (full class reference),
  Forms, JavaScript and Design principles. The docs index and README now
  point at the website.
- **Release tree cleaned:** removed development-only artifacts — `BRAND.md`,
  `assets/BRAND.md`, `docs/BUILD-AND-TEST.md`, `docs/RELEASE-GATE-REPORT.md`,
  `docs/RELEASE-NOTES.md` and the `demo/` showcase folder (superseded by the
  live demos inside the documentation site).
- **Version bumped** to 1.0.1 across `package.json`, `README.md` and this
  changelog; the plugin packages (`nyxvirali-css-framework-typography`, `nyxvirali-css-framework-forms`,
  `nyxvirali-css-framework-container-queries` and the private plugin template) now follow
  the main version instead of lagging at 1.0.0.

## 1.0.0 — Nyxvirali first stable release

Re-versioned from 1.0.1 to establish the clean v1.0 stable line; supersedes the 1.0.1
rebrand release. The component implementation, `nyx-` class prefix and `Nyxvirali` JavaScript
API are unchanged; this entry closes the release-engineering defects flagged in the
pre-release audit and re-runs the verification battery on the 1.0.0 source.

- **Source maps removed from `dist/`:** the build (`scripts/build.mjs`,
  `build-jit.mjs`, `purge-css.mjs`) no longer emits `.css.map` files. This eliminates
  the absolute build-path leak (`file:///home/z/my-project/nyxvirali-css-framework-framework/…`) and
  removes ~1.5 MB of debug weight from the production `dist/`. The `watch` script no
  longer passes `--embed-sources`.
- **Browserslist:** an explicit `browserslist` field is declared for reproducible
  vendor-prefix policy.
- **License holder:** `LICENSE` copyright holder updated to "Nyxvirali CSS contributors".
- **Documented legacy namespace:** the `nyx-` prefix / `Nyxvirali` global / `--nyx-*` tokens are
  documented in the README as stable legacy public API namespaces carried forward from
  Nyxvirali CSS for migration safety.
- **Verification on the 1.0.0 source:** `npm run check` (syntax check of every JS
  module and build/check script) passes; `npm test` (node:test) passes; `npm run build`
  produces `dist/nyxvirali.css`, `dist/nyxvirali.min.css`, `dist/nyxvirali.jit.css`,
  `dist/nyxvirali.jit.min.css`, `dist/nyxvirali.rtl.css`, `dist/nyxvirali.rtl.min.css` with zero
  source maps. The full captured gate table is in the release verification report accompanying the published package.

## 1.0.1 — Rebrand and documentation release

- Rebranded the supplied Nyxvirali CSS 1.0.0 project as Nyxvirali CSS.
- Added NYXVIRALI SVG logo and brand guide.
- Added an all-in-one demo page and expanded Markdown documentation.
- Updated package metadata and optional package scopes.
- Preserved legacy `nyx-` selectors and `Nyxvirali` JavaScript API names for compatibility.

# Changelog

## 1.0.0 — first stable release

Cross-engine verification release. Rounds 1–4 (versions 1.0.1–1.0.4) audited the
framework on a single engine (Chromium) with increasingly deep lenses; this round
closed the last unsampled dimension by running the **entire verification battery
on all three evergreen engines** — Chromium 143, Firefox 144, and WebKit 26 —
under Playwright. Every functional interaction (dropdown, combobox, modal,
offcanvas, toast, carousel, tooltip, tabs, tree, accordion, floating labels),
the full 16-cell coverage matrix (dir × theme × viewport × pointer), the
keyboard focus walk, reduced-motion, print media, forced-colors, 200% text
zoom, and all three extension packages were re-verified per engine:
**372 checks passed, 0 failed** (124 per engine), with zero page errors.

### Result — no framework defects found on Firefox or WebKit

The framework source needed zero changes. The only findings were robustness
gaps in the verification tooling itself:

- A state-dependent measurement: the carousel-dot check read the *live*
  carousel's first dot, whose active/inactive state legitimately depends on
  runtime scroll history. WebKit resets scroll offsets when the document
  direction changes, which correctly re-activates the first dot — the check now
  measures a controlled fixture dot. (The framework's scroll-driven dot state
  behaving this way is by design.)
- A transition race: reading the RTL chevron `rotate` after a fixed 250ms wait
  can land inside the 160ms transition tail under slow (software) rendering.
  Waits now poll `document.getAnimations()` until every finite animation has
  settled.

Two legitimate engine serialization differences are now handled explicitly:
computed `content` keeps the `attr(href)` token on Gecko/WebKit (substituted at
used-value time) where Blink serializes the URL — the print stylesheet's link
URL expansion is additionally proven by pixel-diff in the suite — and computed
colors may arrive as `rgb()`, `color(srgb …)`, `oklch(…)`, or unresolved
`color-mix(in srgb, …)` depending on engine, all of which the in-page contrast
audit parser now understands.

### Verification additions

- `scripts/cross-engine-check.mjs` (`npm run test:engines`): the consolidated
  functional + matrix + specials battery, parameterized per engine; added to
  `npm run check`.

## 1.0.4

Coverage-matrix audit release. Instead of re-reading source, this round rendered
the full component gallery across a matrix of contexts — dir (LTR/RTL) × theme
(light/dark) × viewport (1280/768/390) × pointer (fine/coarse) — and audited the
rendered result with fresh lenses: rendered-text contrast against effective
(alpha-composited, gradient-aware) backgrounds, unintentional text clipping,
touch-target sizes including pseudo-element expansion, a keyboard focus-visibility
walk, `prefers-reduced-motion`, print media, forced-colors, 200% text zoom, the
three extension packages, and a spacing-rhythm sweep. Findings were confirmed
against rendered output before fixing, and every fix is locked behind a
regression check. Totals: 29 unit/compile tests, 82 functional in-browser
checks, 36 extended checks, 32 contrast checks, and a new 41-check matrix
suite — all green.

### Fixed — the 44px touch-target rule never reached pinned controls

The base-layer `(pointer: coarse)` rule uses `:where()` (zero specificity)
inside the earliest cascade layer, so any component rule that pins
`min-height`/`width` in a later layer silently defeated it. On phones every
button stayed 40px (small: 32px), nav links 40px, pagination links 36px,
selects 40px, close buttons 24–32px, and carousel controls 40px — while
padding-sized controls (dropdown items, modal close) did get 44px, an
inconsistency users could feel. Each pinned control now carries its own
coarse-pointer bump, following the pattern the carousel dots established:
buttons (all sizes, icon variants stay square at 44px), selects, nav links,
pagination links, close buttons (including `--sm`), alert close, and carousel
controls. The small-screen carousel gutter grew to 2.75rem so the larger touch
control never overlaps slide content.

### Fixed — carousel clipped text at 200% zoom (WCAG 1.4.4)

Slides were `grid-auto-columns: 100%` items; at 200% text zoom a viewport-wide
slide shrank below its longest word and the card's `overflow: hidden` clipped
the text. A grid `minmax(min-content, 100%)` floor is not a fix — track growth
only happens into *positive* free space, so three slides all collapsed to
min-content (verified: 81px slides, wrong active dot). The track now uses flex
sizing: each slide is `flex: 0 0 100%` floored at `min-content`, which sizes
every item independently — pixel-identical at normal zoom, and under text zoom
the slide grows so the track scrolls instead of clipping.

### Fixed — design-system rhythm

- Badge padding `.2rem` (3.2px) → `.25rem .5rem` (4px/8px): the 3.2px value
  fell off the 4px-based spacing scale the rest of the system uses.
- Chip gap `.35rem` (5.6px) → `.375rem` (6px): aligns with the form-group gap.
- Floating-label field padding `1.35rem/.45rem` (21.6/7.2px) → `1.25rem/.5rem`
  (20/8px), and the floating label gained `line-height: 1.25` so the floated
  label clears the vertically-centered input text.
- Carousel controls and color-mode buttons reset their UA button padding
  (`1px 6px` was leaking through).

### Fixed — extension packages

- The typography package still used `font-weight: 750` for prose headings after
  the core standardized on portable 600/700 steps in 1.0.3; now 700.

### Verification additions

- **New `scripts/matrix-check.mjs`** (`npm run test:matrix`): 41 checks — the
  16-cell rendered matrix (overflow, rendered-text contrast with a full
  alpha-compositing background resolver, clipping, coarse-pointer targets),
  a 20-element keyboard focus walk across all four dir/theme combinations,
  reduced-motion collapse of animations/transitions, print-media rules
  (URL expansion, nav/dialog suppression, ink palette), forced-colors
  boundaries, 200% text zoom, and in-browser verification of all three
  extension packages including container-query behavior driven by the
  container (not the viewport).
- `tests/build.test.js`: 4 new tests (coarse-pointer bumps present for every
  pinned control, zoom-safe flex track, on-grid spacing values, typography
  package weight) — 25 → 29.
- `scripts/functional-check.mjs`: 11 new checks (44px assertions for every
  pinned control on an emulated touch device, square icon buttons at 44px,
  floating-label geometry: rests inside, floats clear of the text zone,
  returns to rest) — 71 → 82.
- The component gallery's gradient demo no longer places text on a
  multi-stop/fading gradient (unreadable at the transparent end by
  construction); gradients demo as swatches with adjacent captions.

## 1.0.3

Production-hardening and UI/UX-standardization release. A third full-source
audit (every SCSS partial, the JS runtime, build scripts, plugins, and tests)
verified every suspicion in a real browser before fixing, then locked each fix
behind a regression check. Totals: 25 unit/compile tests, 71 functional
in-browser checks, 36 extended border/spacing/RTL/responsiveness checks, and a
new 32-pair WCAG contrast audit — all green.

### Fixed — touch devices (the coarse-pointer rule broke compact controls)

The `(pointer: coarse)` accessibility rule forces `min-width/min-height: 44px`
on every button. Intentionally compact controls have no explicit `min-width`,
so on phones the rule inflated them: carousel dots rendered as 44×44px giant
circles and chips grew to 54px-tall rows (verified on an emulated touch
viewport). Both now follow the standard hit-area pattern instead:

- **Carousel dots** — the button is an invisible 32px hit area (44px on touch);
  the visible marker is drawn by `::before` and stays 8px (24px pill when
  `aria-current`). Dots also gained a smooth width/color transition.
- **Chip remove buttons** — the × glyph stays 1.25rem with explicit
  `min-width/min-height: 0`; a transparent `::before` extends the tap target to
  30px (44px on touch) so chips keep their compact height on mobile.

### Fixed — off-canvas borders (wrong edges painted)

- `--end` painted borders on **both** inline edges (double frame); it now
  paints only the inner edge (`border-inline-start`).
- `--bottom` inherited the base vertical `border-inline-end`, drawing a stray
  line on a full-width sheet, and had no top divider; it now paints only
  `border-block-start`.

### Fixed — input groups (double border seam, missing textarea)

Adjacent bordered children (addon/input/button) stacked their 1px borders into
a 2px seam. Children now overlap by 1px (`margin-inline-start: -1px`) and a
focused child raises `z-index: 1` so its border paints above the overlap.
`textarea` joined the radius-reset and `--sm`/`--lg` sizing lists (it
previously kept rounded corners inside groups).

### Fixed — buttons

- `nyx-btn--icon` was hard-wired to the base control height, so
  `nyx-btn--sm nyx-btn--icon` rendered 40×32 and `--lg` 40×48 (not square). Button
  sizing now flows through a local `--_btn-h` token that every size modifier
  retargets; icon buttons are square at all sizes.
- `nyx-btn--outline` now declares its border color explicitly; secondary buttons
  darken their border on hover instead of leaving a light frame on a darkened
  background.

### Fixed — grid

- Responsive column classes (`nyx-col-md-6`, `nyx-col-lg-full`, …) lacked
  `min-width: 0`, so a column styled only with a responsive class let long
  unbreakable content resize its track and displace siblings (verified: a
  360px row grew to 801px with misaligned columns). Every column variant now
  defeats the grid `auto` minimum.
- **Added responsive offsets** (`nyx-offset-sm-1` … `nyx-offset-2xl-11`) and
  responsive auto columns (`nyx-col-{bp}-auto`) — both existed only at the base
  breakpoint before.

### Fixed — form spacing (double-counted gap)

`.nyx-form-group` is a `0.375rem`-gap grid, but labels also carried their own
`margin-block-end`, producing 12px label→input spacing next to 6px input→hint.
Label/hint/feedback margins are zeroed inside form groups; the grid gap alone
spaces children.

### Fixed — navigation & selection states

- Underline navs styled only `.is-active` links; scrollspy sets
  `aria-current="location"`, so spied links in underline navs showed a filled
  pill instead of the underline. Both selectors now resolve to the underline
  treatment.
- Tabs had no hover feedback for unselected tabs; they now gain the standard
  subtle background (excluded for the selected tab).
- Combobox options used one shared background for hover and the
  keyboard-active option; the active option (tracked via
  `aria-activedescendant`) now uses the stronger primary-subtle treatment so
  keyboard users can see where Enter will land.
- Button groups raise `z-index` on hover/active (not just focus) so a hovered
  button's border is never clipped by the next sibling's overlap.
- Table sort indicators gained spacing from the header text and a smaller
  glyph size instead of a bare space-prefixed arrow.
- `nyx-modal__close` gained grid centering, a radius, and hover feedback
  (matching `nyx-close`).
- Tree chevrons now animate their rotation (with a reduced-motion guard),
  consistent with the accordion.

### Standardized — UI/UX and color theory

- **Palette**: every family (brand/success/warning/danger/info) now offers the
  complete standard 50–950 tonal scale, matching the shades the dark-mode
  subtle tokens were already built from. `nyx-bg-brand-950` and friends exist
  for all families.
- **Typography**: non-portable intermediate font-weights (650/750) replaced
  with the standard 600/700 steps — system font stacks round 650/750
  unpredictably across platforms.
- **New `scripts/contrast-audit.mjs`** (also `npm run test:contrast`): reads
  the token maps straight from Sass and asserts 16 fg/bg pairings per theme
  (body/muted/subtle text, button labels, badge/alert text, links, focus
  indicator) against WCAG AA — 32 checks, all passing (weakest pair 4.75:1).
- **New `.nyx-truncate` helper**: the one-stop single-line ellipsis
  (`overflow: hidden` + `text-overflow: ellipsis` + `white-space: nowrap`),
  complementing the granular `nyx-text-overflow-ellipsis` utility.

### Fixed — JavaScript

- Dropdown arrow-key navigation read `dropdown.ownerDocument.activeElement`;
  inside a shadow root the focused menu item lives on the root node, not the
  document. It now prefers the event root's `activeElement` with a document
  fallback.

### Verification additions

- `tests/build.test.js`: 9 new compiled-CSS assertions (responsive columns and
  offsets, icon-button sizing, off-canvas borders, input-group seam, form-group
  spacing, underline nav, dot/chip hit areas, font-weight steps, palette 950).
- `scripts/functional-check.mjs`: 19 new in-browser checks, including a
  dedicated coarse-pointer (touch) context that fails if compact controls
  inflate again (52 → 71).
- `scripts/extended-check.mjs`: 6 new checks for offsets, track integrity,
  textarea groups, and sort indicators (30 → 36).
- `npm run check` now syntax-checks the contrast audit; `npm run
  test:contrast` runs it.

## 1.0.2

RTL-correctness patch. A second full-source audit (every SCSS partial, the JS
runtime, build scripts, and packages) with compiled-CSS structural analysis and
in-browser verification (47 functional checks + 30 extended border/spacing/
RTL/responsiveness checks) found two remaining defect classes, both verified
against rendered output and now covered by regression tests.

### Fixed — RTL chevron rotations (all four were wrong)

The accordion and tree markers are drawn from `border-inline-end` +
`border-block-end`. In RTL the shape mirrors itself (inline-end becomes the
left border), so the un-rotated corner bisector flips from southeast to
southwest — but the RTL add-on's rotation values were never re-anchored for
that mirror, and were derived from an angle-mirroring formula that does not
apply to a self-mirroring shape. Every RTL chevron pointed the wrong way:

- Accordion, collapsed: `135deg` pointed **up**; now `-45deg` points **down**,
  matching the LTR affordance.
- Accordion, expanded: inherited `225deg` and pointed **right**; now `135deg`
  points **up**, matching LTR.
- Tree, collapsed: `135deg` pointed **up**; now `45deg` points **left** — the
  reading-forward direction in RTL, mirroring LTR's right-pointing marker.
- Tree, expanded: inherited the core `45deg` and pointed **left**; a missing
  override was added (`-45deg`) so it points **down** like LTR.

Verified with an exact-geometry raster analysis of the border construction plus
computed-style assertions in the browser check.

### Fixed — tooltip motion

- The tooltip listed `transform` in `transition-property` but animates the
  separate `translate` property, so the slide-in snapped while only the opacity
  faded. The transition now lists `translate`, producing the intended
  fade-and-rise motion. (Regression-guarded in `tests/build.test.js`.)

### Verification additions

- `scripts/functional-check.mjs` now asserts all four RTL chevron rotations
  and the tooltip transition property (47 → 52 in-browser checks).
- `tests/build.test.js` asserts the corrected RTL rotations and the tooltip
  transition list at the compiled-CSS level.

## 1.0.1

Production-hardening release: the v1.0.0 Sass sources did not compile, and several
components shipped with functional defects. Every issue below was found by a full
source audit and verified with automated compile, unit, and in-browser functional
tests (47 browser checks across light/dark, LTR/RTL, and mobile viewports).

### Fixed — build blockers

- `scss/utilities/_api.scss`: invalid Sass map for `align-self` mixed bare values with
  `key: value` pairs, aborting every compilation. The `dist/` folder was empty.
- `scss/utilities/_ratio.scss` and `scss/utilities/_extended.scss`: `@each` over a
  list of single-pair maps does not destructure in Dart Sass, producing invalid
  selectors (`.nyx-ratio-16x9 1.77…`) and broken gradient utilities. Rewritten as plain
  maps; ratio values are quoted strings so `aspect-ratio: 16 / 9` is emitted verbatim.
- `scss/abstracts/_utilities-extended.scss`: `full: 1 / -1` underwent Sass division
  and emitted `grid-column: -1`. Now quoted, emitting `grid-column: 1 / -1`.
- `scripts/purge-css.mjs`: PurgeCSS v6 expects `{ raw, extension }` content objects or
  path strings — the `{ path, extension }` entries silently contributed nothing and
  the extractor crashed on `undefined` content. `npm run build:purged` now works and
  keeps content-referenced classes.

### Fixed — utilities

- Interaction variants (`hover:nyx-underline`, `focus:nyx-ring`, `print:nyx-hidden`, …)
  compiled to double-escaped selectors (`.hover\\:nyx-underline`) that browsers drop;
  they never worked. Now emit valid single-escape selectors.
- Helper aliases (`.nyx-border`, `.nyx-rounded`) were emitted after the generated
  utilities, so `.nyx-border` overrode `.nyx-border-2` at equal specificity. Helpers now
  emit first; duplicates of generated classes (`.nyx-border-0`, `.nyx-w-full`,
  `.nyx-h-full`) were removed.
- Responsive spacing utilities now include per-side classes (`nyx-md-mt-4`,
  `nyx-lg-ps-2`, …), side-aware negative margins (`nyx-mt-n2`), and margin autos
  (`nyx-mt-auto`, `nyx-md-mx-auto`). Base and responsive passes are grouped into one
  media block per breakpoint instead of ~115 scattered queries.
- `col-span` / `grid-cols` utilities covered only steps 1–6 and 12; steps 7–11 added.
- `z-index` utilities gained the missing `backdrop` and `toast` steps; `height` and
  `min-height` gained `dvh` steps.
- Visibility utilities renamed from the confusing `.nyx-visible-hidden` form to
  `.nyx-visibility-visible|hidden|collapse`.
- Deprecated `if()` function calls replaced with plain `@if` assignments; the bundle
  now compiles with zero errors and zero deprecation warnings on Dart Sass 1.83+.

### Fixed — components

- **Select**: reserved arrow space (`padding-inline-end`) but never drew an arrow.
  Single-value selects now get `appearance: none` plus a themed SVG chevron
  (`--nyx-select-icon`), which the RTL add-on flips to the correct side. Multi-selects
  keep native chrome and normal padding.
- **Offcanvas (RTL)**: `[dir="rtl"] .nyx-offcanvas` tied the open-state rule's
  specificity and, loading later, pinned an *open* panel off-screen. Closed-state
  transforms are now scoped with `:not([open])`.
- **Tooltip**: mixed logical inset with a physical translate, mispositioning it in
  RTL; centering is now direction-agnostic (`left: 50%` + `translate`), hidden
  tooltips use `visibility` so they stay out of the accessibility tree, and a dead
  `.nyx-tooltip__arrow` RTL rule (no such class exists) was removed.
- **Carousel**: circular controls overlaid slide content. The carousel now reserves
  side gutters for the controls; gutters and control size shrink below the `sm`
  breakpoint. Added RTL mirroring for the tree chevron; removed `input[type=search]`
  from the forced-LTR input list (RTL users search in their own script).
- **Buttons**: `--success` / `--danger` hardcoded `#fff` text, unreadable in dark
  mode; they now use `--nyx-text-inverted` and gain theme-aware hover states.
- **Toasts**: the `toast()` JS helper applies `nyx-toast--info|success|warning|danger`
  variants that had no styles. Variants now render a colored inline-start accent.
- **Tables**: striped rows used the same background as hover, hiding hover feedback
  on even rows. Stripes are now a lighter tint and hover darkens every row.
- **Tabs**: the active underline stopped 1px short of the container border; tabs now
  overlap it by 1px (matching `nav--underline`) and wrap on small screens.
- **Chips**: physical padding shorthand rendered wrong in RTL; switched to logical
  `padding-block` / `padding-inline`.
- **Nav**: scrollspy sets `aria-current="location"`, but only `"page"` was styled, so
  the active state never appeared. All `aria-current` values except `"false"` now
  style the active link.
- **Skeleton**: `.nyx-placeholder-grid` was emitted twice (skeleton and placeholder
  partials); now emitted once.
- **Modals**: added `--sm`, `--lg`, and `--fullscreen` size variants.
- **Input groups**: `--sm` / `--lg` sizing ignored buttons; `.nyx-btn` is now included.
- **Dark theme tokens**: `primary-subtle` (4.07:1) and `danger-subtle` (3.62:1) failed
  WCAG AA against their foreground colors in dark mode. Subtle tokens now use the
  950-level palette shades — every fg/subtle pair passes AA in both themes.
- **Gradients**: `--nyx-gradient-from` / `--nyx-gradient-to` had no defaults, making
  `nyx-bg-gradient-*` invalid unless paired with `nyx-from-*` / `nyx-to-*`. Defaults added.
- **Touch targets**: the coarse-pointer rule forced 44px boxes on every checkbox and
  radio, breaking dense layouts. Checkboxes/radios are excluded; flexible controls
  (buttons, links, selects, summaries) still enforce 44px.
- `nyx-rem()` ignored its `$base` argument for unitless input; both branches now use it.

### Fixed — JavaScript

- **Carousel**: prev/next disabling used raw `scrollLeft`, which is negative in
  Chromium/Firefox RTL and positive in WebKit — buttons misbehaved or never
  re-enabled in RTL. Edge distances are now measured from slide rects (portable),
  and `move()` flips its scroll sign in RTL. `prefers-reduced-motion` is tracked
  live via a media-query listener instead of being read once at init.
- **Positioning**: `computePosition` treated `start` / `end` alignments as physical,
  opening dropdowns at the wrong edge in RTL. Alignment is now resolved against the
  anchor's computed `direction` (with a safe LTR fallback for detached elements).
- **Combobox**: pressing Enter with nothing highlighted but exactly one visible
  option now commits that option (the "type until one match remains" flow).
- **Tabs**: panels were only discovered inside the tablist container, but valid
  ARIA keeps `role="tabpanel"` elements outside the tablist — those panels never
  toggled. Panels are now resolved through each tab's `aria-controls` anywhere in
  the document (legacy in-group markup keeps working).
- `initDropdowns` no longer leaves stale inline positioning styles around reopened
  menus, and focus is restored on Escape as before.

### Fixed — build pipeline

- `npm run build` also emits a minified RTL bundle (`nyxvirali.rtl.min.css`).
- PurgeCSS no longer prunes `@keyframes` rules used only by runtime-created classes
  (toasts), and the safelist covers navbar/carousel/tree/accordion classes plus
  unprefixed JS state classes (`is-active`, `is-valid`, `has-*`) and all interaction
  variant prefixes.
- New `tests/build.test.js` compiles every entry point on `npm test` and asserts the
  compiled output (key selectors, values, no duplicate classes, JIT pruning, RTL
  scoping) so a broken bundle can never ship silently again.

## 1.0.0

- Initial consolidated Nyxvirali Sass framework release candidate.
- Added responsive utilities, component styles, theme tokens, RTL support, and extension packages.
- Added content-scanned utility generation, PurgeCSS output, source maps, and CSS build scripts.
- Added JavaScript component initialization, lifecycle management, focus handling, and floating-element positioning.
