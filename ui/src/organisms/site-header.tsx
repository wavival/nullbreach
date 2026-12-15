import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { LinkComponent } from "@/lib/link";
import { Brand } from "@/atoms/brand";
import { TerminalLink } from "@/atoms/terminal-link";
import { ButtonLink } from "@/atoms/button";
import {
  LanguageSwitch,
  type LanguageOption,
} from "@/molecules/language-switch";
import { MobileMenu } from "@/molecules/mobile-menu";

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
  /** Language versions of the page, as a segmented switch. */
  languages?: LanguageOption[];
  /** Call to action, after the actions on wide screens and in the menu. */
  cta?: { label: string; href: string; external?: boolean };
  /** Accessible name of the toggle that collapses the navigation below md. */
  menuLabel?: string;
  /** Sticks to the top with a blurred translucent background. */
  sticky?: boolean;
  /** `content` matches the landing content width; `wide` the product. */
  width?: "wide" | "content";
  linkAs?: LinkComponent;
  className?: string;
}

/** Top bar: brand, terminal-style navigation and an actions slot. */
export function SiteHeader({
  brandHref,
  navLabel,
  items = [],
  actions,
  languages,
  cta,
  menuLabel,
  sticky,
  width = "wide",
  linkAs,
  className,
}: SiteHeaderProps) {
  const links = (
    <>
      {items.map((item) => (
        <TerminalLink
          key={item.href}
          href={item.href}
          current={item.current}
          external={item.external}
          linkAs={item.external ? "a" : linkAs}
        >
          {item.label}
        </TerminalLink>
      ))}
    </>
  );
  const ctaLink = cta && (
    <ButtonLink
      href={cta.href}
      external={cta.external}
      linkAs={cta.external ? "a" : linkAs}
      prompt
    >
      {cta.label}
    </ButtonLink>
  );
  return (
    <header
      className={cn(
        "border-b border-border",
        sticky &&
          "sticky top-0 z-(--nb-z-header) border-border/60 bg-bg/90 backdrop-blur-md",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex min-h-navbar flex-wrap items-center gap-lg py-sm",
          width === "wide"
            ? "max-w-7xl px-lg"
            : "w-[min(var(--nb-width-content),calc(100%-var(--nb-space-gutter-wide)))] flex-nowrap justify-between",
        )}
      >
        <Brand href={brandHref} linkAs={linkAs} />
        {items.length > 0 && (
          <nav
            aria-label={navLabel}
            className={cn(menuLabel && "hidden md:block")}
          >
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
        {(actions || languages || cta || menuLabel) && (
          <div
            className={cn(
              "flex items-center gap-md",
              width === "wide" && "ml-auto",
            )}
          >
            {languages && <LanguageSwitch options={languages} />}
            {actions}
            {ctaLink && (
              <div className={cn(menuLabel && "hidden md:contents")}>
                {ctaLink}
              </div>
            )}
            {menuLabel && (
              <MobileMenu label={menuLabel}>
                {links}
                {ctaLink}
              </MobileMenu>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
