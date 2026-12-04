import type { Transition, Variants } from "framer-motion";

/**
 * Motion tokens for the Noirly design system.
 *
 * One rhythm across every app: one ease-out curve, short durations, and only
 * transform and opacity move (never layout, never blur). Nothing loops.
 *
 * Reduced motion is handled globally by <MotionProvider> (MotionConfig with
 * reducedMotion="user"), which strips transform/layout animation from every
 * `motion` component and keeps opacity. Nothing here needs its own guard.
 *
 * Every token below is declared with `satisfies` rather than a type
 * annotation. framer-motion's `Transition` and `Variants` are nominal across
 * installs: if an app resolves its own copy of framer-motion instead of
 * deduping with this package's, an annotated export is typed against *our*
 * copy and the app cannot assign it — `transition={SPRING}` fails with a wall
 * of structurally-identical-but-different types. `satisfies` still checks the
 * literal against framer-motion here, while exporting its structural type,
 * which either copy accepts.
 */

/* ---------------------------------- Easing --------------------------------- */

/** The one curve. Every easing name points at it so nothing drifts apart. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
/** Same curve as EASE_OUT; kept so existing imports keep working. */
export const EASE_IN_OUT = EASE_OUT;
/** Same curve as EASE_OUT; kept so existing imports keep working. */
export const EASE_SOFT = EASE_OUT;

/* --------------------------------- Duration -------------------------------- */

export const DURATION = {
  fast: 0.15,
  base: 0.2,
  slow: 0.36,
  /** The longest anything runs: a page's one entrance. */
  grand: 0.5,
} as const;

/* ---------------------------------- Springs -------------------------------- */

/** Default spring for hover/press and layout-driven indicators. */
export const SPRING = {
  type: "spring",
  stiffness: 400,
  damping: 40,
  mass: 1,
} satisfies Transition;

/** Looser spring for magnetic pointer-following. */
export const SPRING_SOFT = {
  type: "spring",
  stiffness: 300,
  damping: 40,
  mass: 1,
} satisfies Transition;

/** Tight spring for the scroll-progress bar. */
export const SPRING_SCROLL = {
  type: "spring",
  stiffness: 220,
  damping: 40,
  restDelta: 0.001,
} satisfies Transition;

/* --------------------------------- Distance -------------------------------- */

/** Travel distances. Small enough to read as "settling", not "flying in". */
export const TRAVEL = {
  sm: 6,
  md: 8,
  lg: 12,
} as const;

/* --------------------------------- Variants -------------------------------- */

export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASE_SOFT },
  },
} satisfies Variants;

export const fadeUp = {
  hidden: { opacity: 0, y: TRAVEL.md },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
} satisfies Variants;

export const fadeDown = {
  hidden: { opacity: 0, y: -TRAVEL.sm },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
} satisfies Variants;

/** Kept for existing imports. No blur any more: the same fade and rise as fadeUp. */
export const blurUp = {
  hidden: { opacity: 0, y: TRAVEL.md },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.grand, ease: EASE_OUT },
  },
} satisfies Variants;

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.98 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
} satisfies Variants;

/** Card entrance: a short fade and rise. */
export const cardIn = {
  hidden: { opacity: 0, y: TRAVEL.lg },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
} satisfies Variants;

/** Kept for existing imports: now a plain fade and short rise. */
export const maskUp = {
  hidden: { opacity: 0, y: TRAVEL.sm },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
} satisfies Variants;

/* -------------------------------- Staggering ------------------------------- */

/**
 * 50ms between items. Keep groups to six or fewer so the last one is not
 * late.
 */
export function stagger(children = 0.05, delay = 0) {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: children, delayChildren: delay },
    },
  } satisfies Variants;
}

/* ------------------------------ Viewport config ---------------------------- */

/**
 * Fire once, a little before the element is fully on screen, so content is
 * already settled by the time the reader's eye arrives.
 */
export const VIEWPORT = { once: true, margin: "-12% 0px -12% 0px" } as const;

/* ------------------------------ Page transition ---------------------------- */

export const pageTransition = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    // Exits run shorter than enters.
    transition: { duration: DURATION.base, ease: EASE_IN_OUT },
  },
} satisfies Variants;

/* --------------------------------- Helpers --------------------------------- */

/** Standard press feedback for tappable surfaces. */
export const TAP = { scale: 0.98 } as const;

/** Retired: cards no longer lift on hover. Kept as a no-op for existing imports. */
export const HOVER_LIFT = { y: 0 } as const;
