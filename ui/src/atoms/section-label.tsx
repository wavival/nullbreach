import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SectionLabelProps = HTMLAttributes<HTMLSpanElement>;

/** Uppercase command label above a heading: `$ LS ./TOOLS`. */
export function SectionLabel({
  className,
  children,
  ...props
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "block font-mono text-label font-bold tracking-wider text-primary uppercase",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
