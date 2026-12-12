import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface WindowFrameProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Text in the title bar, rendered as code (`nullbreach / scan`). */
  title?: ReactNode;
  as?: "div" | "article" | "section";
  interactive?: boolean;
  /** Set false when the body brings its own layout and spacing. */
  padded?: boolean;
  bodyClassName?: string;
}

/** Terminal window: three-dot title bar plus a body. */
export function WindowFrame({
  title,
  as: Tag = "div",
  interactive,
  padded = true,
  className,
  bodyClassName,
  children,
  ...props
}: WindowFrameProps) {
  return (
    <Tag
      className={cn(
        "overflow-hidden rounded border border-border bg-surface/90 shadow-large",
        interactive &&
          "transition duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-glow",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-sm border-b border-border bg-surface-alt/60 px-md py-sm">
        <span aria-hidden="true" className="flex gap-xs">
          <i className="size-2.5 rounded-full bg-severity-critical" />
          <i className="size-2.5 rounded-full bg-severity-high" />
          <i className="size-2.5 rounded-full bg-success" />
        </span>
        {title !== undefined && (
          <code className="ml-sm font-mono text-body-sm text-foreground-muted">
            {title}
          </code>
        )}
      </div>
      <div className={cn(padded && "p-xl", bodyClassName)}>{children}</div>
    </Tag>
  );
}
