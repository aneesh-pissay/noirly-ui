# Noirly design system

One kit for every Noirly app and the portfolio that introduces them.

**The idea.** A desk at night with one lamp on. Surfaces are graphite, type is
paper grey, and the accent is the one lit thing: it marks where you are (the
active nav row, the selected tab, the focused field) and nothing else in the
chrome. People sit in these apps for an hour at a time, so the chrome stays
quiet and the content (a ledger's figures, a chart, a list) carries the colour.

**House rules**

1. Surfaces come from one graphite ramp and separate by a step or a hairline.
   No glass, grain, glow or gradient.
2. The accent marks where you are. Buttons are the off-white (dark) or ink
   (light) fill from the ramp, not the accent.
3. Labels are sentence case at normal tracking. Mono is for figures, IDs,
   timestamps and keys.
4. Fraunces at 500 for page titles and the big figures, Hanken for everything
   you read or click. Weights stay at 400 and 500.
5. Motion explains a change and stops: one curve
   (`cubic-bezier(0.22, 1, 0.36, 1)`), 150 to 360ms, transform and opacity
   only. Nothing loops and nothing follows the pointer by default.

## What ships where

| Import | Needs | Contains |
|---|---|---|
| `@noirly-dev/ui/styles.css` | tailwindcss ^4 | Tokens, base layer, primitives, type scale, ambient background |
| `@noirly-dev/ui/effects.css` | — | Opt-in pointer spotlight and custom cursor (neutral) |
| `@noirly-dev/ui/transitions.css` | — | Opt-in route fade |
| `@noirly-dev/ui` | react, next | Tokens, themes, fonts, UI + shell components, `SiteBackground`, `CustomCursor`, `PageTransition`, pointer hooks |
| `@noirly-dev/ui/motion` | framer-motion | Motion tokens and every animated component |
| `@noirly-dev/ui/scroll` | lenis | `SmoothScroll`, scroll-mode hooks |
| `@noirly-dev/ui/experience` | both | `NoirlyExperience`: flat background and motion defaults, effects opt-in |

The split exists so an app that never animates does not pull framer-motion into
its bundle by importing a `Button`.

## Wiring an app

```css
/* app/globals.css */
@import "tailwindcss";
@source "../node_modules/@noirly-dev/ui/dist";
@import "@noirly-dev/ui/styles.css";
@import "@noirly-dev/ui/effects.css";
@import "@noirly-dev/ui/transitions.css";
@import "lenis/dist/lenis.css";
```

```tsx
// app/layout.tsx
import { NoirlyHead, noirlyFontClassName } from "@noirly-dev/ui";
import { NoirlyExperience } from "@noirly-dev/ui/experience";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark h-full" data-theme="gold" suppressHydrationWarning>
      <head>
        <NoirlyHead themeId="gold" />
      </head>
      <body className={`${noirlyFontClassName} flex min-h-dvh flex-col antialiased`}>
        <NoirlyExperience mark="Noirly">{children}</NoirlyExperience>
      </body>
    </html>
  );
}
```

Since 0.4.0 the wrapper is quiet by default: a flat background and the motion
provider. The cursor, pointer spotlight, route fade and smooth scroll are still
props, all `false` by default. Turn one on only with a reason:

```tsx
<NoirlyExperience smoothScroll>
```

Lenis takes over the document scroller, so it does not mix with a virtualiser
that measures `window.scrollY` itself.

## Colour

Every palette shares one graphite ramp; a palette changes only `accent` and
`accentInk`. `buildThemeCss()` writes the tokens the CSS uses and
`<NoirlyHead>` inlines them during SSR, so there is no flash before hydration.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg-deep` | #0f0f10 | #f4f4f5 | Sidebar |
| `--bg` | #141415 | #fafafa | Page |
| `--surface` | #19191b | #ffffff | Card |
| `--surface-2` | #232325 | #f4f4f5 | Raised: active row, input, avatar |
| `--surface-3` | #2b2b2e | #ececee | Track: switch, progress |
| `--text` | #ededed | #171717 | Primary text, primary button fill |
| `--text-secondary` | #a1a1a6 | #525252 | Body copy, nav labels |
| `--text-muted` | #8a8a90 | #6b6b6b | Meta, captions, icons |
| `--hairline` | text at 8% | text at 8% | Borders and rules |

`--positive`, `--negative` and `--destructive` are toned to sit inside the
ramp. `--card-gradient`, `--card-sheen`, `--glow` and `--grain-opacity` are
still defined, as flat values, for older app code.

Adding a theme means adding one accent pair per scheme and clearing the gate:

```bash
pnpm build && pnpm themes:verify
```

Four pairs per scheme have to reach WCAG AA normal text (4.5:1): text on bg,
accent-ink on accent, accent on bg, and text on surface. All seven current
palettes clear it in both schemes.

## Type

Fraunces for page titles and figures, Hanken Grotesk for interface and prose,
JetBrains Mono for numbers and meta, loaded through `next/font` and exposed as
`noirlyFontClassName`.

`.display-xl` · `.display-lg` · `.display-md` and `.page-title` are Fraunces 500.
`.section-title` is Hanken 500. `.lede` and `.copy` are prose, `.numeral` and
`.stat-value` are tabular figures, `.meta` is mono meta for IDs, timestamps
and counts, and `.mono-label` is a small muted label for words (sans since 0.4.0).
`.eyebrow` is a small muted sentence-case line above a title. `.text-outline`
is retired and renders solid.

## Surfaces and motion

`.shell` for the page gutter, `.section-y` for vertical rhythm, `.surface` /
`.surface-flat` for panels, `.surface-lift` for things that float,
`.hairline-x` / `.hairline-y` / `.rule` for dividers, `.btn` (+ `-solid` /
`-ghost` / `-quiet` / `-danger` / `-sm` / `-lg` / `-icon`) and `.chip` for
controls. Radii are 4 / 8 / 12 / 16 / 20 (`--r-xs` to `--r-xl`): buttons and
inputs 8, cards 16, dialogs 20. `.grain`, `.aura` and `.spotlight` are retired
and render nothing.

Motion: `<MotionProvider>` sets `reducedMotion="user"` and the one curve.
`Reveal`, `StaggerGroup`, `TextReveal` and `SpotlightCard` give one short fade
and rise. `TiltCard` and `Magnetic` render their children without effect, and
`Marquee` is a static row of chips; their names stay so pages keep compiling.

## Capability gates

The expressive layer is additive and removes itself where it does not belong:

- **Touch**: no custom cursor, no pointer spotlight, no smooth scroll.
- **Reduced motion**: entrances resolve to their final state and the cursor
  drops its trailing ring.
- **No JavaScript** — `cursor: none` is gated on an attribute set from JS, so a
  failed bundle leaves the system cursor in place rather than none at all.
