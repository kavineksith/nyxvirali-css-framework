---
title: Utilities
description: The complete Nyxvirali CSS utility API — spacing, typography, color scales, flexbox, grid, borders, effects and more, all with responsive variants.
---

Nyxvirali CSS ships a full utility layer generated from a configurable Sass API.
Every utility accepts **responsive variants** — prefix the class with a
breakpoint and it applies from that width up.

| Prefix | Applies from |
| --- | --- |
| *(none)* | 0 — always |
| `nyx-sm-` | 480px |
| `nyx-md-` | 768px |
| `nyx-lg-` | 1024px |
| `nyx-xl-` | 1280px |
| `nyx-2xl-` | 1536px |

```html demo
<div class="nyx-row">
  <div class="nyx-col-12 nyx-col-md-6 nyx-col-lg-4">
    <div class="nyx-p-3 nyx-bg-surface-sunken nyx-border nyx-rounded-md nyx-text-center">responsive column</div>
  </div>
  <div class="nyx-col-12 nyx-col-md-6 nyx-col-lg-8">
    <div class="nyx-p-3 nyx-bg-surface-sunken nyx-border nyx-rounded-md nyx-text-center nyx-md-text-end">nyx-md-text-end</div>
  </div>
</div>
```

## Spacing

The spacing scale is the backbone of every margin and padding utility — 10
steps on a `0.25rem` base, growing progressively:

| Step | Value | Step | Value |
| --- | --- | --- | --- |
| `0` | `0` | `6` | `2rem` |
| `1` | `0.25rem` | `7` | `2.5rem` |
| `2` | `0.5rem` | `8` | `3rem` |
| `3` | `0.75rem` | `9` | `4rem` |
| `4` | `1rem` | `10` | `5rem` |
| `5` | `1.5rem` | | |

Pattern: `nyx-{p|m}{side?}-{step}` where side is one of
`t` `b` `s` (inline-start) `e` (inline-end) `x` `y` — or nothing for all
sides. Margins add `-n` negative steps (`nyx-mt-n2` → `margin-top: -0.5rem`)
and `auto` (`nyx-mx-auto`).

```html demo
<div class="nyx-stack" style="max-width: 22rem">
  <div class="nyx-p-2 nyx-bg-surface-sunken nyx-rounded-md nyx-text-center">nyx-p-2</div>
  <div class="nyx-p-6 nyx-bg-surface-sunken nyx-rounded-md nyx-text-center">nyx-p-6</div>
  <div class="nyx-p-10 nyx-bg-surface-sunken nyx-rounded-md nyx-text-center">nyx-p-10</div>
</div>
```

Gap utilities follow the same steps: `nyx-gap-{0-10}`, plus `nyx-col-gap-*` and
`nyx-row-gap-*` for grid and flex contexts.

## Typography

| Utility | Values |
| --- | --- |
| `nyx-fs-{size}` | `xs` 12px · `sm` 14px · `base` 16px · `lg`…`7xl` fluid `clamp()` |
| `nyx-fw-{weight}` | `normal` · `medium` · `semibold` · `bold` |
| `nyx-leading-{lead}` | `tight` · `snug` · `normal` · `relaxed` |
| `nyx-tracking-{track}` | `tighter` · `tight` · `normal` · `wide` · `wider` · `widest` |
| `nyx-transform-{case}` | `lowercase` · `uppercase` · `capitalize` · `none` |
| `nyx-text-{align}` | `start` · `center` · `end` · `justify` |
| `nyx-text-wrap-{mode}` | `wrap` · `nowrap` · `balance` · `pretty` |
| `nyx-whitespace-{mode}` | `normal` · `nowrap` · `pre` · `pre-line` · `pre-wrap` · `break-spaces` |
| `nyx-font-{family}` | `sans` · `mono` |
| `nyx-h1` … `nyx-h6`, `nyx-small` | heading/label shortcuts matching element defaults |
| `nyx-truncate` | one-line ellipsis clip |

```html demo
<p class="nyx-fs-2xl nyx-fw-bold nyx-tracking-tight">Fluid display text</p>
<p class="nyx-text-muted nyx-fs-sm">Body copy in muted tone, sized down with nyx-fs-sm.</p>
<p class="nyx-transform-uppercase nyx-fs-xs nyx-tracking-widest nyx-text-subtle">Overline label</p>
```

## Colors

Every palette exposes 11 shades (`50` `100` … `900` `950`) as background,
text and border utilities — `nyx-bg-{palette}-{shade}`, `nyx-text-{palette}-{shade}`,
`nyx-border-{palette}-{shade}`:

| Palette | Semantic role |
| --- | --- |
| `brand` | the interactive accent ramp |
| `success`, `warning`, `danger`, `info` | status ramps |
| `neutral` | UI chrome, text, borders |

Plus token-bound shortcuts that follow the active theme automatically:

| Utility | Effect |
| --- | --- |
| `nyx-bg-surface` / `nyx-bg-sunken` / `nyx-bg-raised` | themed surfaces |
| `nyx-bg-primary` … `nyx-bg-info` | semantic fills |
| `nyx-text-muted` / `nyx-text-subtle` / `nyx-text-inverted` / `nyx-text-default` | themed text |
| `nyx-border-color-default` / `-strong` / `-primary` / `-danger` | themed borders |
| `nyx-link-primary` … `nyx-link-danger` | colored link text |

```html demo
<div class="nyx-cluster">
  <span class="nyx-badge nyx-badge--primary">Primary</span>
  <span class="nyx-p-2 nyx-rounded-md nyx-bg-brand-50 nyx-text-brand-700">bg-brand-50 / text-brand-700</span>
  <span class="nyx-p-2 nyx-rounded-md nyx-bg-danger-50 nyx-text-danger-700">bg-danger-50 / text-danger-700</span>
</div>
```

Gradients compose from stops: `nyx-bg-gradient-to-{r,l,t,b}` with
`nyx-from-{color}` and `nyx-to-{color}`:

```html demo
<div class="nyx-bg-gradient-to-r nyx-from-primary nyx-to-info nyx-rounded-lg" style="height: 2.5rem" aria-hidden="true"></div>
```

## Layout & display

| Utility | Values |
| --- | --- |
| `nyx-d-{display}` | `none` `block` `inline` `inline-block` `flex` `inline-flex` `grid` `inline-grid` `contents` |
| `nyx-flex-{direction}` | `row` `column` `row-reverse` `column-reverse` |
| `nyx-flex-wrap-{mode}` | `wrap` `wrap-reverse` `nowrap` |
| `nyx-items-{align}` | `start` `center` `end` `baseline` `stretch` |
| `nyx-justify-{align}` | `start` `center` `end` `between` `around` `evenly` |
| `nyx-self-{align}` | `auto` `start` `center` `end` `stretch` |
| `nyx-grow-0/1`, `nyx-shrink-0/1` | flex grow/shrink |
| `nyx-basis-{size}` | `0` `auto` `full` `half` `quarter` `third` `two-thirds` `three-quarters` |
| `nyx-grid-cols-{n}` | 1–12 explicit grid tracks |
| `nyx-col-span-{n}` | span 1–12, `auto`, `full` |
| `nyx-grid-flow-{mode}` | `row` `column` (+`-dense`) |
| `nyx-place-items-{align}` | `start` `center` `end` `stretch` |
| `nyx-place-content-{align}` | `start` `center` `end` `between` `around` `evenly` |
| `nyx-order-{n}` | `0-5`, `first`, `last` |

```html demo
<div class="nyx-d-flex nyx-items-center nyx-justify-between nyx-p-4 nyx-border nyx-rounded-md" style="max-width: 26rem">
  <span>nyx-d-flex · items-center</span>
  <span class="nyx-badge nyx-badge--success">justify-between</span>
</div>
```

## Sizing

`nyx-w-{size}` and `nyx-h-{size}` accept `auto` `full` `screen` `dvh` `fit`
`min` `max` (plus `nyx-w-half`); `nyx-min-w-*` / `nyx-min-h-*` cover minimums
(`0` `full` `screen` `dvh` `fit` `min` `max`); `nyx-mw-*` caps widths
(`prose` `screen-sm` `screen-md` `screen-lg` `screen-xl` `full` `none`).

## Borders & radius

| Utility | Values |
| --- | --- |
| `nyx-border` / `nyx-border-{side}` | `s` `e` `t` `b` `x` `y` — logical sides |
| `nyx-border-{width}` | `0` `1` `2` `4` |
| `nyx-border-style-{style}` | `solid` `dashed` `dotted` `none` |
| `nyx-rounded-{size}` | `none` `sm` `md` `lg` `xl` `2xl` `full` |
| `nyx-ring` / `nyx-ring-{width}` | `0` `1` `2`, with `nyx-ring-offset-2` |

```html demo
<div class="nyx-cluster">
  <span class="nyx-p-3 nyx-border nyx-rounded-none">rounded-none</span>
  <span class="nyx-p-3 nyx-border nyx-rounded-md">rounded-md</span>
  <span class="nyx-p-3 nyx-border nyx-rounded-full">rounded-full</span>
  <span class="nyx-p-3 nyx-border-2 nyx-border-style-dashed nyx-rounded-lg">dashed</span>
</div>
```

## Effects & visibility

| Utility | Values |
| --- | --- |
| `nyx-shadow-{size}` | `none` `sm` `md` `lg` `xl` |
| `nyx-opacity-{n}` | `0` `25` `50` `75` `100` |
| `nyx-overflow-{mode}` | `visible` `hidden` `clip` `auto` `scroll` (+ `-x-` / `-y-`) |
| `nyx-pos-{mode}` | `static` `relative` `absolute` `fixed` `sticky` |
| `nyx-z-{layer}` | `auto` `dropdown` `sticky` `fixed` `backdrop` `modal` `popover` `tooltip` `toast` |
| `nyx-visibility-{mode}` | `visible` `hidden` `collapse` |
| `nyx-sr-only`, `nyx-visually-hidden` | screen-reader-only content |
| `nyx-cursor-{type}` | `pointer` `help` `not-allowed` `wait` `grab` … |
| `nyx-select-{mode}` | `auto` `text` `all` `none` |
| `nyx-object-{fit}` / `nyx-object-pos-*` | media fit & position |

## Content flow

| Utility | Purpose |
| --- | --- |
| `nyx-float-{start,end,none}` + `nyx-clear-*` + `nyx-clearfix` | legacy float layouts |
| `nyx-list-style-{style}` | `disc` `decimal` `square` `lower-alpha` `none` |
| `nyx-break-{mode}` | `normal` `words` `all` |
| `nyx-text-overflow-{mode}` | `clip` `ellipsis` |

## Customizing the utility API

The utility layer is generated from Sass maps in `scss/utilities/` — add a
step, a palette or a whole family there and rebuild. The JIT build
(`nyxvirali.config.mjs`) and PurgeCSS build respect the same configuration, so
your custom utilities flow through every build path.

```scss
// scss/utilities/_api.scss (excerpt) — the spacing map drives p/m/gap
$spacing: (
  "0": 0, "1": 0.25rem, "2": 0.5rem, /* … */ "10": 5rem
);
```
