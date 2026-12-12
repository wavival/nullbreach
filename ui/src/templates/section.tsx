import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** `band` spans the full width with a darker strip and keeps the content centred. */
  tone?: "plain" | "band";
  /** Faint horizontal scanlines behind the content. */
  scanlines?: boolean;
  spacing?: "section" | "hero" | "end";
  /** Centres the content horizontally. */
  centered?: boolean;
}

const spacingClasses = {
  section: "py-section",
  hero: "py-xl sm:py-[clamp(3rem,8vw,6rem)]",
  end: "mb-2xl",
};

const container =
  "mx-auto w-[min(var(--container-content),calc(100%-1.25rem))] sm:w-[min(var(--container-content),calc(100%-2rem))]";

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
  const lines =
    scanlines &&
    "relative isolate after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:bg-[repeating-linear-gradient(0deg,color-mix(in_srgb,var(--nb-color-primary)_4%,transparent)_0_1px,transparent_1px_4px)] after:content-['']";
  if (tone === "band") {
    return (
      <section
        className={cn(
          "scroll-mt-20 border-y border-border bg-bg/60",
          spacingClasses[spacing],
          lines,
          className,
        )}
        {...props}
      >
        <div className={container}>{children}</div>
      </section>
    );
  }
  return (
    <section
      className={cn(
        container,
        "scroll-mt-20",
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

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

/** Centred block with the content width, for content outside a Section. */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn(container, className)} {...props} />;
}
