import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  SeverityBadge,
  SeverityDot,
  type Severity,
} from "@/atoms/severity-badge";
import { ScanProgress } from "@/molecules/scan-progress";

export interface Finding {
  severity: Severity;
  title: ReactNode;
  location: ReactNode;
}

export interface FindingsPanelProps {
  /** Accessible name of the panel. */
  label: string;
  title?: ReactNode;
  counts: Partial<Record<Severity, number>>;
  findings: Finding[];
  progress?: { value: number; label: ReactNode };
  className?: string;
}

const order: Severity[] = ["critical", "high", "medium", "low"];

/** Live-scan summary: severity counts, top findings and scan progress. */
export function FindingsPanel({
  label,
  title = "findings.log",
  counts,
  findings,
  progress,
  className,
}: FindingsPanelProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex min-h-panel-min min-w-0 flex-col gap-lg rounded border border-border bg-surface-alt/40 p-lg font-mono text-body-sm md:min-h-0",
        className,
      )}
    >
      <div className="flex justify-between text-foreground-muted">
        <strong className="font-medium text-primary">{title}</strong>
        <span>
          <i
            aria-hidden="true"
            className="mr-xs inline-block size-dot-sm animate-pulse rounded-full bg-primary"
          />
          live
        </span>
      </div>
      <div className="flex flex-wrap gap-x-md gap-y-sm">
        {order
          .filter((severity) => counts[severity] !== undefined)
          .map((severity) => (
            <SeverityBadge key={severity} severity={severity}>
              {counts[severity]}
            </SeverityBadge>
          ))}
      </div>
      <ul className="m-0 grid list-none gap-md p-0 text-foreground-muted">
        {findings.map((finding, index) => (
          <li key={index} className="flex min-w-0 items-center gap-sm">
            <SeverityDot severity={finding.severity} />
            <b className="font-medium text-foreground">{finding.title}</b>
            <small className="ml-auto text-tag text-foreground-subtle">
              {finding.location}
            </small>
          </li>
        ))}
      </ul>
      {progress && <ScanProgress {...progress} />}
    </div>
  );
}
