import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Severity = "critical" | "high" | "medium" | "low";

const severityText: Record<Severity, string> = {
  critical: "text-severity-critical",
  high: "text-severity-high",
  medium: "text-severity-medium",
  low: "text-severity-low",
};

export const severityLabels: Record<Severity, string> = {
  critical: "CRIT",
  high: "HIGH",
  medium: "MED",
  low: "LOW",
};

export interface SeverityDotProps extends HTMLAttributes<HTMLSpanElement> {
  severity: Severity;
}

/** A coloured bullet; decorative, so the text next to it must carry meaning. */
export function SeverityDot({
  severity,
  className,
  ...props
}: SeverityDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(severityText[severity], className)}
      {...props}
    >
      ●
    </span>
  );
}

export interface SeverityBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  severity: Severity;
  children?: ReactNode;
}

/** `● HIGH 7`: severity label with an optional count or text. */
export function SeverityBadge({
  severity,
  children,
  className,
  ...props
}: SeverityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-xs font-mono text-body-sm font-bold",
        severityText[severity],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true">●</span>
      {severityLabels[severity]}
      {children !== undefined && <span>{children}</span>}
    </span>
  );
}
