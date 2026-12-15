import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SplitLayoutProps = HTMLAttributes<HTMLDivElement>;

/** Two columns (main wider than aside) that stack below the md breakpoint. */
export function SplitLayout({ className, ...props }: SplitLayoutProps) {
  return (
    <div
      className={cn(
        "grid gap-xl p-lg md:grid-cols-(--nb-grid-split) md:gap-frame-gap md:p-frame",
        className,
      )}
      {...props}
    />
  );
}
