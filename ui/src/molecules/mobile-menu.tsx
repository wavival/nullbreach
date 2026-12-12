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
        className="grid size-10 cursor-pointer list-none place-items-center rounded border border-border text-foreground-muted [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true">☰</span>
      </summary>
      <div className="absolute top-[calc(100%+0.5rem)] right-0 z-30 flex w-[min(18rem,calc(100vw-2rem))] flex-col gap-md rounded border border-border bg-bg p-lg font-mono text-body-sm shadow-large">
        {children}
      </div>
    </details>
  );
}
