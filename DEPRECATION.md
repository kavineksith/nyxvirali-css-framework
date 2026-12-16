# Deprecation Policy

Nyxvirali CSS Framework follows [Semantic Versioning](https://semver.org/).

## What counts as a deprecation

A class, custom property, data attribute, JS method or event is deprecated when a future
major version will remove or change it in a backwards-incompatible way. Deprecated features
continue to work in the current major line.

## How deprecations are announced

1. The deprecation is noted in [CHANGELOG.md](CHANGELOG.md) under `[Unreleased]` with a
   `Deprecated` subsection.
2. The relevant docs page (component, utility or API reference) marks the feature as
   **deprecated** with the version in which it will be removed.
3. The runtime emits a single `console.warn` the first time a deprecated JS API is used
   (CSS-only deprecations cannot warn at runtime).

## Removal cadence

Deprecated features are removed only in a new major version, and only after at least one
minor release of notice. There is no fixed calendar — the maintainer announces the intent
in a release and a corresponding GitHub issue.

## Current deprecations

None. The v1 line has no deprecated classes, custom properties, data attributes or APIs.
