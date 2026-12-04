# Changelog

## 0.4.0

A quieter Noirly. The public API is unchanged; defaults and visuals change.

**Colour**
- Every palette shares one graphite ramp. A palette now changes only the accent.
- Text roles are solid colours: `--text`, `--text-secondary`, `--text-muted`.
- New tokens: `--surface-3`. `--surface-2` is the raised step.
- No glass, grain, card gradient, sheen or glow. The retired tokens stay defined as flat values.
- The accent marks where you are: the active nav row (a 2px rule), the selected tab and the focused field.

**Components**
- Buttons have an 8px radius, use Hanken 14/500 in sentence case, and are 40px tall (32 small, 44 large). Primary is the off-white or ink fill. No shimmer, glow, lift or scale on hover; there is a 0.98 press.
- `Button` `variant="ghost"` is borderless (`.btn-quiet`); `secondary` keeps the outline. `destructive` uses `.btn-danger` and the theme token.
- Labels, eyebrows, table headers, stat labels, badges, chips and nav group labels are sentence case at normal tracking.
- Fraunces runs at weight 500 throughout.
- `.mono-label` is a small muted sans label (13/500). Use `.meta` for mono figures.
- `SidebarBrand`, `Avatar` and `EmptyState` are neutral; the accent is reserved for the active row.
- The `Dialog` close control reads `Close` with an `Esc` keycap.
- `Skeleton` is a still block.
- `AuthShell` has no glow orb.

**Motion and experience**
- One curve, `cubic-bezier(0.22, 1, 0.36, 1)`, with 150, 200 and 360ms durations.
- `NoirlyExperience` defaults: `cursor`, `spotlight`, `pageTransition` and `smoothScroll` are `false`.
- `SiteBackground` is a flat `--bg`.
- `PageTransition` is a 150ms background fade with no wordmark.
- `TiltCard` and `Magnetic` render children without effect. `Marquee` is a static row of chips. `TextReveal` fades the whole line in once. `SpotlightCard` has no pointer light or lift.

**Fixes**
- `next/navigation` type shim declares `useServerInsertedHTML`, so the package builds again.

**Storybook**
- New Foundations page. Toolbar switches for scheme and palette. Sample data is neutral.
