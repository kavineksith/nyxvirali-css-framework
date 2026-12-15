---
title: Migration
description: Moving between Nyxvirali CSS versions, and the compatibility contract that keeps upgrades boring — including the Nyxvirali CSS lineage and the nyx- namespace policy.
---

Nyxvirali CSS treats **public API stability** as a release requirement: the
`nyx-` class prefix, the `Nyxvirali` JavaScript global, the `--nyx-*` token namespace
and every `data-nyxvirali-*` attribute are documented, stable public API. An
upgrade should never force a mechanical rename across your codebase.

## Compatibility policy

| Surface | Contract |
| --- | --- |
| Component classes (`nyx-btn`, `nyx-card__body`, …) | Stable within a major version |
| Utility classes (`nyx-p-4`, `nyx-md-col-6`, …) | Stable; new steps/families are additive |
| Tokens (`--nyx-*`) | Stable names; values may be refined in minor releases |
| JS API (named exports + `Nyxvirali` global) | Additive only within a major version |
| `data-nyxvirali-*` attributes | Stable |
| Markup structure of components | Element/modifier slots (`__body`, `--lg`) are stable; internal DOM details may be refined |

## Upgrading minor versions

1. Read the [changelog](../CHANGELOG.md) — breaking changes are flagged and
   rare.
2. Bump the version in `package.json` and reinstall.
3. If you compile from Sass, rebuild and check for deprecation warnings —
   the test suite compiles with `--fatal-deprecation` settings so the
   sources stay clean.
4. Re-run your visual checks. The coverage matrix in the repo
   (`scripts/matrix-check.mjs`) is a good template for your own.

## Coming from Nyxvirali CSS

Nyxvirali CSS v1.0.0 continues the component conventions of the earlier Nyxvirali
CSS source. In practice:

- **No class renames needed** — the `nyx-` prefix is identical.
- **No JS rewrites** — import paths change from `nyxvirali-css-framework` to
  `nyxvirali-css-framework`, the exported functions keep their names, and the `Nyxvirali`
  global still exists for legacy code.
- **No token renames** — `--nyx-*` custom properties are unchanged.
- **Distribution files** keep the `nyxvirali*.css` names inside
  `nyxvirali-css-framework/dist/` for path compatibility.

```diff
- <link rel="stylesheet" href="node_modules/nyxvirali-css-framework/dist/nyxvirali.min.css">
+ <link rel="stylesheet" href="node_modules/nyxvirali-css-framework/dist/nyxvirali.min.css">

- import { init } from "nyxvirali-css-framework";
+ import { init } from "nyxvirali-css-framework/js";
```

## v1.0.0 → v1.0.1

A documentation-and-hygiene patch release:

- New `docs-site/` documentation website (compiled from `docs/*.md` with
  `node docs-site/build.mjs`).
- Development-only artifacts (branding notes, build/test tracking docs,
  demo pages) removed from the tree.
- No CSS, JS or token changes — drop-in replacement.

## Before upgrading

1. Back up your Sass entry point and theme overrides.
2. Compare the old and new package metadata.
3. Update asset paths only where the changelog says a distribution file name
   changed.
4. Keep existing component class names and data attributes unless a specific
   migration note says otherwise.
5. Rebuild and run your project's visual and interaction tests.
