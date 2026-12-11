import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Prompt } from "@/atoms/prompt";

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Command shown above the heading (`history --recent`). */
  command?: ReactNode;
  heading?: ReactNode;
  headingLevel?: 2 | 3;
  as?: "section" | "aside" | "div" | "article";
}

/** Bordered surface with an optional command line and heading. */
export function Panel({
  command,
  heading,
  headingLevel = 2,
  as: Tag = "section",
  className,
  children,
  ...props
}: PanelProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Tag
      className={cn(
        "rounded border border-border bg-surface/80 p-xl shadow-large",
        className,
      )}
      {...props}
    >
      {command !== undefined && <Prompt>{command}</Prompt>}
      {heading !== undefined && (
        <Heading className="mt-sm font-mono text-h4 text-foreground">
          {heading}
        </Heading>
      )}
      {children}
    </Tag>
  );
}
