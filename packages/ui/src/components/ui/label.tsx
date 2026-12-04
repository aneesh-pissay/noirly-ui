import * as React from "react";
import { cn } from "../../lib/utils.js";

export function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "text-[0.8125rem] font-medium leading-5 text-[var(--text-secondary)]",
        className,
      )}
      {...props}
    />
  );
}
