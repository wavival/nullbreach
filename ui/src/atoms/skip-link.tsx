import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SkipLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
}

/** First focusable element of a page; visible only while focused. */
export function SkipLink({
  href = "#main",
  className,
  children = "Skip to content",
  ...props
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "fixed left-lg top-lg z-(--nb-z-skip-link) -translate-y-[200%] rounded bg-primary px-md py-sm font-mono text-body text-primary-foreground focus:translate-y-0",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
