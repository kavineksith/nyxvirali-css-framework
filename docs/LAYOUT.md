---
title: Layout
description: Containers, the 12-column grid, and the three layout primitives — stack, cluster and switcher — that remove 90% of your flexbox boilerplate.
---

Nyxvirali CSS treats layout as its own layer with four tools: a **container**,
a **12-column responsive grid**, and the **stack / cluster / switcher**
primitives for one-dimensional layouts. All of them use logical properties,
so RTL builds work without changes.

## Container

`nyx-container` centers content with a max-width and responsive gutter:

```html demo
<div class="nyx-container">
  <p class="nyx-p-4 nyx-bg-surface-sunken nyx-text-center nyx-rounded-md">
    Container content — centered, max-width capped, gutters scale with the viewport.
  </p>
</div>
```

| Utility | Behavior |
| --- | --- |
| `nyx-container` | centered, `--nyx-container-padding` gutters, fluid below the max width |

## The grid: `nyx-row` + `nyx-col-*`

Rows are CSS grid wrappers; columns span 1–12 tracks. Prefix any column class
with a breakpoint to change the span responsively.

| Class pattern | Effect |
| --- | --- |
| `nyx-col-1` … `nyx-col-12` | span N of 12 tracks |
| `nyx-col-auto` | size to content |
| `nyx-col-full` | span all tracks |
| `nyx-col-md-6` | span 6 from the `md` breakpoint up |
| `nyx-offset-2` | leave 2 tracks empty before the column |
| `nyx-row--tight` | remove the gutter |

Breakpoints: `sm` 480px · `md` 768px · `lg` 1024px · `xl` 1280px · `2xl` 1536px.

```html demo flow
<div class="nyx-row">
  <div class="nyx-col-12 nyx-col-md-6"><div class="nyx-p-3 nyx-bg-primary nyx-text-inverted nyx-rounded-md nyx-text-center">nyx-col-md-6</div></div>
  <div class="nyx-col-12 nyx-col-md-6"><div class="nyx-p-3 nyx-bg-primary nyx-text-inverted nyx-rounded-md nyx-text-center">nyx-col-md-6</div></div>
  <div class="nyx-col-12 nyx-col-md-4"><div class="nyx-p-3 nyx-bg-surface-sunken nyx-border nyx-rounded-md nyx-text-center">nyx-col-md-4</div></div>
  <div class="nyx-col-12 nyx-col-md-8"><div class="nyx-p-3 nyx-bg-surface-sunken nyx-border nyx-rounded-md nyx-text-center">nyx-col-md-8</div></div>
</div>
```

> [!TIP]
> Stack on mobile, widen on desktop: pair `nyx-col-12` with `nyx-col-md-N` —
> the exact pattern used across these docs.

## Stack — vertical rhythm

`nyx-stack` lays children out in a column with a consistent gap (`--nyx-gutter`,
overridable per instance):

```html demo
<div class="nyx-stack" style="max-width: 24rem">
  <div class="nyx-p-3 nyx-bg-surface-sunken nyx-rounded-md">First</div>
  <div class="nyx-p-3 nyx-bg-surface-sunken nyx-rounded-md">Second</div>
  <div class="nyx-p-3 nyx-bg-surface-sunken nyx-rounded-md">Third</div>
</div>
```

| Variant | Gap |
| --- | --- |
| `nyx-stack--sm` | tighter |
| `nyx-stack` | default gutter |
| `nyx-stack--lg` | roomier |

## Cluster — horizontal groups

`nyx-cluster` is a wrapping flex row with a gap — buttons, chips, avatars,
filter bars:

```html demo
<div class="nyx-cluster">
  <button class="nyx-btn" type="button">Save</button>
  <button class="nyx-btn nyx-btn--secondary" type="button">Cancel</button>
  <span class="nyx-badge nyx-badge--success">Autosaved</span>
</div>
```

| Variant | Behavior |
| --- | --- |
| `nyx-cluster--sm` | smaller gap |
| `nyx-cluster--between` | `justify-content: space-between` |
| `nyx-cluster--center` | center on both axes |

Dividers between cluster children come free with `nyx-divide-x`:

```html demo
<div class="nyx-cluster nyx-divide-x">
  <span class="nyx-px-3">Docs</span>
  <span class="nyx-px-3">Components</span>
  <span class="nyx-px-3">Utilities</span>
</div>
```

## Switcher — responsive side-by-side

`nyx-switcher` shows children side by side when there is room and stacks them
on narrow containers. The switch point is the `--nyx-switch-at` custom
property (default `30rem`) — tune it inline:

```html demo
<div class="nyx-switcher">
  <div class="nyx-card"><div class="nyx-card__body nyx-text-center">Card A</div></div>
  <div class="nyx-card"><div class="nyx-card__body nyx-text-center">Card B</div></div>
</div>
```

## Flow — content rhythm

`nyx-flow` adds vertical spacing *between* sibling elements (`margin-block-start`
on `* + *`), driven by the `--nyx-flow` variable (default `1em`, so it scales
with the text size). Use it for prose-like content blocks:

```html demo
<div class="nyx-flow" style="max-width: 26rem">
  <p><strong>Step 1.</strong> Install the package.</p>
  <p><strong>Step 2.</strong> Link the stylesheet.</p>
  <p><strong>Step 3.</strong> Mark up components.</p>
</div>
```

| Variant | Spacing |
| --- | --- |
| `nyx-flow--sm` | `0.5rem` |
| `nyx-flow` | `1em` (scales with font size) |
| `nyx-flow--lg` | `1.5rem` |

## Aspect ratios

Media frames with fixed ratios via `nyx-ratio`:

```html demo
<div class="nyx-ratio nyx-ratio-16x9 nyx-border nyx-rounded-lg">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect width='320' height='180' fill='%2394a3b8'/%3E%3C/svg%3E" alt="">
</div>
```

Available ratios: `nyx-ratio-1x1`, `nyx-ratio-4x3`, `nyx-ratio-16x9`, `nyx-ratio-21x9`.
