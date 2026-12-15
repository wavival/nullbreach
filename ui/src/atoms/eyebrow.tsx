import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type EyebrowProps = HTMLAttributes<HTMLSpanElement>;

/** Small pill that introduces a hero or section: `✦ AI-powered ...`. */
export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-sm rounded-full border border-primary/30 bg-primary/10 px-md py-xs font-mono text-body-sm text-primary",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
