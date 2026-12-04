import { cn } from "../../lib/utils.js";

interface MagneticProps extends React.PropsWithChildren {
  className?: string;
  /** Retired with the effect. Accepted and ignored. */
  strength?: number;
}

/**
 * Retired in 0.4.0: controls no longer drift toward the pointer. Renders the
 * same inline-flex wrapper so layouts and responsive display classes are
 * unchanged.
 */
export function Magnetic({ children, className }: MagneticProps) {
  return <span className={cn("inline-flex", className)}>{children}</span>;
}
