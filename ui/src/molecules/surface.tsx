import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "article" | "section" | "aside";
  padding?: "md" | "lg";
}

/** Translucent bordered surface, the base of landing cards. */
export function Surface({
  as: Tag = "div",
  padding = "lg",
  className,
  ...props
}: SurfaceProps) {
  return (
    <Tag
      className={cn(
        "rounded border border-border bg-surface-alt/40",
        padding === "lg" ? "p-[clamp(1.25rem,3vw,2rem)]" : "p-lg",
        className,
      )}
      {...props}
    />
  );
}
