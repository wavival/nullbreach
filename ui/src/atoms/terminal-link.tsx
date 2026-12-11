import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { externalLinkProps, type LinkComponent } from "@/lib/link";

export interface TerminalLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  href: string;
  current?: boolean;
  external?: boolean;
  /** Shows the `~/` path prefix. */
  prompt?: boolean;
  linkAs?: LinkComponent;
  children?: ReactNode;
}

/** Navigation link in the terminal style; `current` marks the active page. */
export function TerminalLink({
  href,
  current,
  external,
  prompt = true,
  linkAs: Link = "a",
  className,
  children,
  ...props
}: TerminalLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "border-b border-transparent font-mono text-body-sm text-foreground-muted no-underline transition-colors",
        "hover:border-primary/50 hover:text-primary aria-[current=page]:border-primary/50 aria-[current=page]:text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
      {...externalLinkProps(external)}
      {...props}
    >
      {prompt && <span aria-hidden="true">~/</span>}
      {children}
    </Link>
  );
}
