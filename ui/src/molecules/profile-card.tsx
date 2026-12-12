import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/atoms/section-label";

export interface ProfileCardProps {
  image: { src: string; alt: string; width?: number; height?: number };
  label?: ReactNode;
  name: ReactNode;
  link?: { href: string; label: ReactNode };
  children?: ReactNode;
  className?: string;
}

/** Portrait, name, handle and a short bio. */
export function ProfileCard({
  image,
  label,
  name,
  link,
  children,
  className,
}: ProfileCardProps) {
  return (
    <div
      className={cn(
        "flex max-w-[34rem] items-start gap-lg rounded border border-border bg-surface-alt/40 p-lg sm:items-center",
        className,
      )}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width ?? 128}
        height={image.height ?? 128}
        loading="lazy"
        decoding="async"
        className="size-20 shrink-0 rounded border border-primary/50 object-cover sm:size-32"
      />
      <div>
        {label !== undefined && <SectionLabel>{label}</SectionLabel>}
        <h2 className="my-xs font-mono text-body-lg font-medium text-foreground">
          {name}
        </h2>
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-body-sm text-foreground-muted hover:text-primary"
          >
            {link.label}
          </a>
        )}
        {children !== undefined && (
          <p className="text-body text-foreground-muted">{children}</p>
        )}
      </div>
    </div>
  );
}
