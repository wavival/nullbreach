import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { gaps, type Gap } from "@/lib/layout";

export interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  gap?: Gap;
  /** Keeps every item on one row; long labels wrap inside their item. */
  nowrap?: boolean;
}

/** Row of inline items that wraps, such as a group of buttons. */
export function Cluster({
  gap = "md",
  nowrap,
  className,
  ...props
}: ClusterProps) {
  return (
    <div
      className={cn(
        "flex items-center",
        nowrap ? "[&>*]:min-w-0 [&>*]:whitespace-normal" : "flex-wrap",
        gaps[gap],
        className,
      )}
      {...props}
    />
  );
}
