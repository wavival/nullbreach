import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type TagProps = HTMLAttributes<HTMLSpanElement>;

export function Tag({ className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface-alt/50 px-sm py-xs font-mono text-tag text-foreground",
        className,
      )}
      {...props}
    />
  );
}
