import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface DisplayHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3;
  size?: "display" | "section" | "card";
  /** Shows the `>` prompt before the text. */
  prompt?: boolean;
  /** Blinking block cursor after the text. */
  caret?: boolean;
}

const sizes = {
  display: "text-display-compact sm:text-display",
  section: "text-display-sm",
  card: "text-body-lg font-medium",
};

/** Monospace heading in the terminal voice, with optional prompt and caret. */
export function DisplayHeading({
  level = 2,
  size = level === 1 ? "display" : "section",
  prompt = true,
  caret,
  className,
  children,
  ...props
}: DisplayHeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn("font-mono text-foreground", sizes[size], className)}
      {...props}
    >
      {prompt && (
        <span aria-hidden="true" className="text-primary">
          &gt;{" "}
        </span>
      )}
      <span
        className={cn(
          caret &&
            "after:ml-2xs after:inline-block after:h-[1em] after:w-(--nb-caret-width) after:animate-blink after:bg-primary after:align-(--nb-caret-offset) after:content-['']",
        )}
      >
        {children}
      </span>
    </Tag>
  );
}
