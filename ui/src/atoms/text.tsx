import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  tone?: "default" | "muted";
  /** Monospace lead paragraph with a left rule. */
  lead?: boolean;
  /** Dimmed marker before the text, `# `. */
  marker?: ReactNode;
}

/** Body paragraph in the foundation type scale. */
export function Text({
  tone = "muted",
  lead,
  marker,
  className,
  children,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        tone === "muted" ? "text-foreground-muted" : "text-foreground",
        lead &&
          "max-w-[58ch] border-l-2 border-border pl-md font-mono text-body leading-[1.8]",
        className,
      )}
      {...props}
    >
      {marker !== undefined && (
        <b aria-hidden="true" className="text-foreground-subtle">
          {marker}
        </b>
      )}
      {children}
    </p>
  );
}
