import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DisplayHeading } from "@/atoms/display-heading";
import { SectionLabel } from "@/atoms/section-label";
import { Surface } from "@/molecules/surface";

export interface SectionHeadingProps {
  label?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** `card` frames it in a Surface; `plain` keeps it bare. */
  variant?: "card" | "plain";
  className?: string;
}

/** Command label, section title and a one-line description. */
export function SectionHeading({
  label,
  title,
  description,
  variant = "card",
  className,
}: SectionHeadingProps) {
  const content = (
    <>
      {label !== undefined && <SectionLabel>{label}</SectionLabel>}
      <DisplayHeading level={2} prompt={false} className="my-md">
        {title}
      </DisplayHeading>
      {description !== undefined && (
        <p className="text-foreground-muted">
          <span className="text-foreground-subtle"># </span>
          {description}
        </p>
      )}
    </>
  );
  if (variant === "plain") {
    return <div className={cn("mb-2xl", className)}>{content}</div>;
  }
  return <Surface className={className}>{content}</Surface>;
}
