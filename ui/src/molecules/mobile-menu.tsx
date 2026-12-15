import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MobileMenuProps {
  /** Accessible name of the toggle, `Open menu`. */
  label: string;
  children: ReactNode;
  className?: string;
}

/** Disclosure menu for narrow screens, built on details/summary (no JS). */
export function MobileMenu({ label, children, className }: MobileMenuProps) {
  return (
    <details className={cn("relative md:hidden", className)}>
      <summary
        aria-label={label}
        className="grid size-control cursor-pointer list-none place-items-center rounded border border-border text-foreground-muted [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true">☰</span>
      </summary>
      <div className="absolute top-[calc(100%+var(--nb-space-sm))] right-0 z-(--nb-z-menu) flex w-[min(var(--nb-size-menu),calc(100vw-var(--nb-space-gutter-wide)))] flex-col gap-md rounded border border-border bg-bg p-lg font-mono text-body-sm shadow-large">
        {children}
      </div>
    </details>
  );
}
