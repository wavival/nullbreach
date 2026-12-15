import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ScanProgressProps {
  /** 0 to 100. */
  value: number;
  label: ReactNode;
  className?: string;
}

/** Decorative scan bar with a caption; the caption carries the value. */
export function ScanProgress({ value, label, className }: ScanProgressProps) {
  const width = `${Math.min(100, Math.max(0, value))}%`;
  return (
    <div className={cn("mt-auto pt-sm text-foreground-subtle", className)}>
      <div
        aria-hidden="true"
        className="mb-sm h-track overflow-hidden rounded-full bg-border"
      >
        <i
          className="block h-full animate-fill rounded-full bg-primary"
          style={{ width }}
        />
      </div>
      <small className="text-body-sm">{label}</small>
    </div>
  );
}
