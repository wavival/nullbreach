import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { LinkComponent } from "@/lib/link";
import { Brand } from "@/atoms/brand";
import { TerminalLink } from "@/atoms/terminal-link";

export interface NavItem {
  label: ReactNode;
  href: string;
  current?: boolean;
  external?: boolean;
}

export interface SiteHeaderProps {
  brandHref: string;
  navLabel: string;
  items?: NavItem[];
  /** Right-hand slot: language switch, session info, sign-in or sign-out. */
  actions?: ReactNode;
  linkAs?: LinkComponent;
  className?: string;
}

/** Top bar: brand, terminal-style navigation and an actions slot. */
export function SiteHeader({
  brandHref,
  navLabel,
  items = [],
  actions,
  linkAs,
  className,
}: SiteHeaderProps) {
  return (
    <header className={cn("border-b border-border", className)}>
      <div className="mx-auto flex min-h-navbar max-w-7xl flex-wrap items-center gap-lg px-lg py-sm">
        <Brand href={brandHref} linkAs={linkAs} />
        {items.length > 0 && (
          <nav aria-label={navLabel}>
            <ul className="m-0 flex list-none flex-wrap items-center gap-lg p-0">
              {items.map((item) => (
                <li key={item.href}>
                  <TerminalLink
                    href={item.href}
                    current={item.current}
                    external={item.external}
                    linkAs={item.external ? "a" : linkAs}
                  >
                    {item.label}
                  </TerminalLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {actions && (
          <div className="ml-auto flex items-center gap-md">{actions}</div>
        )}
      </div>
    </header>
  );
}
