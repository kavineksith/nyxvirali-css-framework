# Contributing to Nyxvirali CSS

Thanks for your interest in improving Nyxvirali CSS! This is a small,
single-maintainer project, so the process is lightweight.

## Project status

Nyxvirali CSS is published as a personal portfolio project to demonstrate Sass
architecture, accessible component design and front-end engineering practice.
It is **not yet battle-tested at scale**. Contributions that improve
correctness, accessibility, browser-engine parity or documentation are very
welcome.

## Ways to contribute

- **Bug reports** — open an issue using the bug-report template. Include a
  reduced test case (a single self-contained HTML file is ideal), the browser
  and OS, and the framework version.
- **Accessibility fixes** — Nyxvirali CSS targets **WCAG 2.2 Level AA**. If you
  find a component that fails a contrast, focus-order or screen-reader check,
  that is a bug; please report it with the audit step that exposed it.
- **Documentation** — clearer docs are always welcome. Keep examples runnable
  from a plain `file://` page (no build step) so they stay reproducible.
- **Components and utilities** — discuss the API in an issue first so the
  public class-name / token namespace stays stable.

## Development setup

```bash
git clone <repo>
cd <pkg>
npm install        # sass + build tooling
npm run build      # compile dist/
npm test           # smoke tests
```

`npm install` is only needed to work on Nyxvirali CSS itself. End users need
nothing from npm to consume the framework.

## Coding conventions

- **SCSS** — Sass-first, `@use` over `@import`, every component in its own
  partial under `scss/components/` (`nyx--*` class prefix).
- **CSS custom properties** — the `nyx--*` token namespace is a stable
  public API; do not rename existing tokens (extend instead).
- **JavaScript** — vanilla ES modules, zero runtime dependencies, all
  top-level browser API access SSR-guarded. No bundler is required to read
  the source.
- **No new runtime dependencies.** Build/dev tooling is fine; anything that
  ships in `dist/` or `js/` must stay dependency-free (or be declared as an
  optional peer dependency and documented in `THIRD_PARTY_LICENSES.md`).

## Pull request checklist

- `npm run build` succeeds and `npm test` passes.
- No new runtime dependency (or it is documented in
  `THIRD_PARTY_LICENSES.md`).
- `CHANGELOG.md` updated under an `[Unreleased]` heading.
- Public API changes reflected in `docs/`.

## Licensing

By contributing you agree your contributions are licensed under the project's
[MIT licence](LICENSE).
