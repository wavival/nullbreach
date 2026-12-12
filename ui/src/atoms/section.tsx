import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { contentWidth } from "@/lib/layout";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** `band` spans the full width with a darker strip and keeps the content centred. */
  tone?: "plain" | "band";
  /** Faint horizontal scanlines behind the content. */
  scanlines?: boolean;
  /** `continued` drops the top padding, for a block that follows a section. */
  spacing?: "section" | "hero" | "end" | "continued";
  /** Centres the content horizontally. */
  centered?: boolean;
}

const spacingClasses = {
  section: "py-section",
  hero: "py-xl sm:py-hero",
  end: "mb-2xl",
  continued: "pb-section",
};

const scanlineClasses =
  "relative isolate after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:bg-(image:--nb-pattern-scanlines) after:content-['']";

/** Page section with the content width, vertical rhythm and optional band. */
export function Section({
  tone = "plain",
  scanlines,
  spacing = "section",
  centered,
  className,
  children,
  ...props
}: SectionProps) {
  const lines = scanlines && scanlineClasses;
  if (tone === "band") {
    return (
      <section
        className={cn(
          "scroll-mt-anchor border-y border-border bg-bg/60",
          spacingClasses[spacing],
          lines,
          className,
        )}
        {...props}
      >
        <div className={contentWidth}>{children}</div>
      </section>
    );
  }
  return (
    <section
      className={cn(
        contentWidth,
        "scroll-mt-anchor",
        spacingClasses[spacing],
        centered && "flex justify-center",
        lines,
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
