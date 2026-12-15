import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { gaps, type Gap } from "@/lib/layout";

const paddings = { none: "", lg: "p-xl", xl: "p-panel" };

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  gap?: Gap;
  padding?: keyof typeof paddings;
}

/** Vertical flow of blocks, aligned to the start. */
export function Stack({
  gap = "md",
  padding = "none",
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col items-start",
        gaps[gap],
        paddings[padding],
        className,
      )}
      {...props}
    />
  );
}
