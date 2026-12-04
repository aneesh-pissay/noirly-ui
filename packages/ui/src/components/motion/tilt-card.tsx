import type { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Retired with the tilt. Accepted and ignored. */
  cursor?: string | null;
}

/**
 * Retired in 0.4.0: the card no longer tilts toward the pointer. Renders its
 * children in a plain wrapper so existing pages keep their layout.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  return <div className={className}>{children}</div>;
}

export default TiltCard;
