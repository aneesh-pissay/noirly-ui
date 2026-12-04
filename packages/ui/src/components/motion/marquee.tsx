import { cn } from "../../lib/utils.js";

interface MarqueeProps {
  items: string[];
  /** Retired with the loop. Accepted and ignored. */
  speed?: number;
  className?: string;
}

/**
 * A row of tags.
 *
 * It used to scroll forever. A list that moves on its own is hard to read and
 * pulls the eye away from the page, so since 0.4.0 it is a static, wrapping
 * list of chips. The name is kept so existing pages keep compiling.
 */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}
