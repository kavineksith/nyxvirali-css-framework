# Governance

Nyxvirali CSS is a **single-maintainer** open-source project. The maintainer
(Kavin Eksith, @kavineksith) has final say on the direction of the
project, the public API surface and what is merged.

## Roles

- **Maintainer** — triages issues, reviews and merges pull requests, cuts
  releases, owns the public API and the token namespace.
- **Contributor** — anyone who opens a merged pull request. Contributors are
  listed in [AUTHORS.md](AUTHORS.md).

## Decision making

Decisions are made in the open, in issues and pull requests. For routine
fixes the maintainer merges directly. For changes to the public API (class
names, `data-*` attributes, CSS custom-property tokens, JS exports) the
maintainer waits at least a few days for community feedback before merging,
and records the change in `CHANGELOG.md` under `[Unreleased]`.

## Succession

If the maintainer becomes inactive, ownership of the repository and the npm
package can be transferred to a willing, trusted contributor. Until then the
project is maintained as-is on a best-effort basis.

## Code of conduct

All participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).
