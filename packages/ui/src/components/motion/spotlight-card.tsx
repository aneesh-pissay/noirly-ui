"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { cardIn, VIEWPORT } from "../../lib/motion.js";
import { cn } from "../../lib/utils.js";

interface SpotlightCardProps extends React.PropsWithChildren {
  className?: string;
  /** Disable the scroll entrance when the card is sequenced by a parent. */
  animateIn?: boolean;
  /** Retired: cards no longer lift on hover. Accepted and ignored. */
  lift?: boolean;
  as?: "div" | "article" | "li";
}

/**
 * Surface card with a short fade-and-rise entrance.
 *
 * Since 0.4.0 there is no pointer spotlight and no hover lift: the card is a
 * plain `.surface` that responds to hover with a hairline step. The name is
 * kept so existing pages keep compiling.
 */
export const SpotlightCard = forwardRef<HTMLElement, SpotlightCardProps>(
  function SpotlightCard({ children, className, animateIn = true, as = "div" }, ref) {
    const Comp = { div: motion.div, article: motion.article, li: motion.li }[as];

    return (
      <Comp
        ref={ref as React.Ref<HTMLDivElement & HTMLElement & HTMLLIElement>}
        className={cn("surface surface-interactive overflow-clip rounded-[var(--r-lg)]", className)}
        variants={animateIn ? cardIn : undefined}
        initial={animateIn ? "hidden" : undefined}
        whileInView={animateIn ? "show" : undefined}
        viewport={animateIn ? VIEWPORT : undefined}
      >
        {children}
      </Comp>
    );
  },
);

SpotlightCard.displayName = "SpotlightCard";
