import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type OutputBlockProps = HTMLAttributes<HTMLDivElement>;

/** Pre-wrapped result area for model answers and analysis reports. */
export function OutputBlock({ className, ...props }: OutputBlockProps) {
  return (
    <div
      className={cn(
        "whitespace-pre-wrap rounded border border-primary/30 bg-surface-alt p-lg text-body text-foreground",
        className,
      )}
      {...props}
    />
  );
}
