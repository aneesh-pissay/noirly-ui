import type { ReactNode } from "react";
import { cn } from "../../lib/utils.js";

export type SidebarBrandProps = {
  logo: ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
};

/**
 * Product name in the interface face with its mark beside it. The mark is
 * neutral: the accent in the sidebar belongs to the active row.
 */
export function SidebarBrand({ logo, title, subtitle, className }: SidebarBrandProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--r-sm)] bg-[var(--surface-2)] text-[var(--text)] shadow-[inset_0_0_0_1px_var(--hairline)]">
        {logo}
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <p className="truncate text-[0.9375rem] font-medium leading-5">{title}</p>
        {subtitle ? <p className="truncate text-[0.75rem] leading-4 text-[var(--text-muted)]">{subtitle}</p> : null}
      </div>
    </div>
  );
}
