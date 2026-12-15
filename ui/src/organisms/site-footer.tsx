import type { CSSProperties, ReactNode } from "react";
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
  /** Links shown on the legal line, opposite the `bottom` text. */
  bottomLinks?: FooterGroup;
  /** Adds its own width and side padding. Turn off inside a `Container`. */
  inset?: boolean;
  linkAs?: LinkComponent;
  className?: string;
}

function FooterLinks({
  links,
  linkAs,
  className,
}: {
  links: FooterLink[];
  linkAs?: LinkComponent;
  className?: string;
}) {
  return (
    <ul className={cn("m-0 flex list-none p-0", className)}>
      {links.map((link) => (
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
  );
}

/** Footer shared by the landing and the app: brand, link groups, legal line. */
export function SiteFooter({
  brandHref,
  tagline,
  groups,
  bottom,
  bottomLinks,
  inset = true,
  linkAs,
  className,
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "w-full border-t border-border pb-2xl pt-2xl",
        inset && "mx-auto max-w-7xl px-lg",
        className,
      )}
    >
      <div
        className="grid grid-cols-2 gap-2xl md:grid-cols-[var(--nb-grid-footer-lead)_repeat(var(--footer-groups),minmax(0,1fr))]"
        style={
          { "--footer-groups": Math.max(groups.length, 1) } as CSSProperties
        }
      >
        <div className="col-span-full md:col-span-1">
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
            <FooterLinks
              links={group.links}
              linkAs={linkAs}
              className="flex-col gap-sm"
            />
          </nav>
        ))}
      </div>
      {(bottom || bottomLinks) && (
        <div className="mt-2xl flex flex-col items-start gap-lg border-t border-border pt-lg sm:flex-row sm:items-center sm:justify-between">
          {bottom && (
            <small className="font-mono text-caption text-foreground-subtle">
              {bottom}
            </small>
          )}
          {bottomLinks && (
            <nav aria-label={bottomLinks.label}>
              <FooterLinks
                links={bottomLinks.links}
                linkAs={linkAs}
                className="flex-row flex-wrap gap-lg"
              />
            </nav>
          )}
        </div>
      )}
    </footer>
  );
}
