import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { LinkComponent } from "@/lib/link";
import { Brand } from "@/atoms/brand";
import { TerminalLink } from "@/atoms/terminal-link";

export interface FooterLink {
  label: ReactNode;
  href: string;
  external?: boolean;
}

export interface FooterGroup {
  title?: ReactNode;
  label: string;
  links: FooterLink[];
}

export interface SiteFooterProps {
  brandHref?: string;
  tagline?: ReactNode;
  groups: FooterGroup[];
  bottom?: ReactNode;
  linkAs?: LinkComponent;
  className?: string;
}

/** Footer shared by the landing and the app: brand, link groups, legal line. */
export function SiteFooter({
  brandHref,
  tagline,
  groups,
  bottom,
  linkAs,
  className,
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "mx-auto w-full max-w-7xl border-t border-border px-lg pb-2xl pt-xl",
        className,
      )}
    >
      <div className="flex flex-col gap-xl md:flex-row md:items-start md:justify-between">
        <div>
          <Brand href={brandHref} linkAs={linkAs} />
          {tagline && (
            <p className="mt-sm font-mono text-body-sm text-foreground-muted">
              # {tagline}
            </p>
          )}
        </div>
        {groups.map((group) => (
          <nav
            key={group.label}
            aria-label={group.label}
            className="flex flex-col gap-sm"
          >
            {group.title && (
              <h2 className="font-mono text-label uppercase text-foreground-subtle">
                {group.title}
              </h2>
            )}
            <ul className="m-0 flex list-none flex-wrap gap-x-lg gap-y-sm p-0 md:flex-col">
              {group.links.map((link) => (
                <li key={link.href}>
                  <TerminalLink
                    href={link.href}
                    external={link.external}
                    linkAs={link.external ? "a" : linkAs}
                  >
                    {link.label}
                  </TerminalLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {bottom && (
        <div className="mt-xl font-mono text-body-sm text-foreground-subtle">
          {bottom}
        </div>
      )}
    </footer>
  );
}
