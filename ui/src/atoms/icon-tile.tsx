import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface IconTileProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md";
}

/** Square tinted tile for a glyph or a step number. */
export function IconTile({
  size = "md",
  className,
  children,
  ...props
}: IconTileProps) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded border border-primary/30 bg-primary/10 font-mono text-primary",
        size === "md" ? "size-control text-h4" : "size-control-sm text-body-sm",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
