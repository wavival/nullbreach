import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface Metric {
  value: ReactNode;
  label: ReactNode;
}

export interface MetricListProps {
  items: Metric[];
  className?: string;
}

/** Row of headline figures as a description list. */
export function MetricList({ items, className }: MetricListProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-3 gap-sm rounded border border-border bg-surface-alt/40 p-md font-mono sm:gap-lg sm:px-xl sm:py-lg",
        className,
      )}
    >
      {items.map((item, index) => (
        <div key={index}>
          <dt className="text-h4 font-bold text-primary">{item.value}</dt>
          <dd className="mt-xs text-body-sm text-foreground-muted">
            {item.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
