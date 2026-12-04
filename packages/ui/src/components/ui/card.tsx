import * as React from "react";
import { cn } from "../../lib/utils.js";

type CardVariant = "default" | "flat" | "interactive";

/**
 * The product surface: one step up the graphite ramp and a hairline.
 *
 * `.surface` draws the hairline as an inset box-shadow, so do not add a
 * `border` or a Tailwind `shadow-*` on top: the utility replaces the whole
 * box-shadow and the hairline disappears.
 */
const variantClass: Record<CardVariant, string> = {
  default: "surface",
  flat: "surface-flat",
  interactive: "surface surface-interactive",
};

export function Card({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: CardVariant }) {
  return (
    <div
      className={cn(variantClass[variant], "rounded-[var(--r-lg)]", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1 p-5 pb-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("section-title", className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-[0.875rem] leading-5 text-[var(--text-secondary)]", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("p-5 pt-0", className)} {...props} />;
}

/** Actions row. Separated by a rule rather than boxed off. */
export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 border-t border-[var(--hairline)] px-5 py-3",
        className,
      )}
      {...props}
    />
  );
}
