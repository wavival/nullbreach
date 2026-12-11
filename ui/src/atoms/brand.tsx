import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import type { LinkComponent } from "@/lib/link";

export interface BrandProps extends HTMLAttributes<HTMLElement> {
  href?: string;
  linkAs?: LinkComponent;
  size?: "sm" | "md";
}

/** The `[nullbreach]` wordmark; a link when `href` is given. */
export function Brand({
  href,
  linkAs: Link = "a",
  size = "md",
  className,
  ...props
}: BrandProps) {
  const content = (
    <>
      <span aria-hidden="true" className="text-primary">
        [
      </span>
      <span className="text-primary">null</span>
      <span>breach</span>
      <span aria-hidden="true" className="text-primary">
        ]
      </span>
    </>
  );
  const classes = cn(
    "inline-flex items-baseline font-mono font-bold text-foreground no-underline",
    size === "sm" ? "text-body" : "text-body-lg",
    className,
  );
  if (href) {
    return (
      <Link href={href} aria-label="NullBreach" className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <span className={classes} {...props}>
      {content}
    </span>
  );
}
