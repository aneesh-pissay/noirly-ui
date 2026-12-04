"use client";

import { motion } from "framer-motion";
import { maskUp, VIEWPORT } from "../../lib/motion.js";
import { useInstantEntrance } from "../../hooks/use-coarse-pointer.js";

interface TextRevealProps {
  /** Plain text. Split on whitespace, each word masked and lifted in turn. */
  text: string;
  className?: string;
  /** Retired: the heading enters as one line. Accepted and ignored. */
  gap?: number;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Retired: renders solid text. Accepted and ignored. */
  outline?: boolean;
  /** Above-the-fold hero copy: animate on mount, not on scroll (mobile LCP). */
  priority?: boolean;
}

/**
 * Heading entrance: the whole line fades and rises a few pixels, once.
 *
 * It used to lift each word out of a mask in turn, which made headlines take
 * a second to become readable. The props are unchanged; `gap` is ignored and
 * `outline` now renders solid text.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "span",
  priority = false,
}: TextRevealProps) {
  const instant = useInstantEntrance();
  const runInstant = priority || instant;

  return (
    <Tag className={className}>
      <motion.span
        className="inline-block"
        variants={maskUp}
        transition={delay ? { delay } : undefined}
        initial={runInstant ? "show" : "hidden"}
        {...(runInstant ? {} : { whileInView: "show", viewport: VIEWPORT })}
        animate={runInstant ? "show" : undefined}
      >
        {text}
      </motion.span>
    </Tag>
  );
}
