import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SplitLayoutProps = HTMLAttributes<HTMLDivElement>;

/** Two columns (main wider than aside) that stack below the md breakpoint. */
export function SplitLayout({ className, ...props }: SplitLayoutProps) {
  return (
    <div
      className={cn(
        "grid gap-xl p-lg md:grid-cols-[1.15fr_1fr] md:gap-[clamp(1.5rem,4vw,3rem)] md:p-[clamp(1.25rem,4vw,2.5rem)]",
        className,
      )}
      {...props}
    />
  );
}

export type GridProps = HTMLAttributes<HTMLDivElement>;

/** Six-column grid for cards; size each child with GridItem. */
export function Grid({ className, ...props }: GridProps) {
  return (
    <div
      className={cn("mt-lg grid grid-cols-6 gap-lg", className)}
      {...props}
    />
  );
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  span?: "third" | "half" | "full";
}

const spans = {
  third: "col-span-6 sm:col-span-3 md:col-span-2",
  half: "col-span-6 sm:col-span-3",
  full: "col-span-6",
};

/** Grid cell: a third, half or full row on wide screens, full on phones. */
export function GridItem({
  span = "third",
  className,
  ...props
}: GridItemProps) {
  return <div className={cn(spans[span], "min-w-0", className)} {...props} />;
}

const gaps = { sm: "gap-sm", md: "gap-md", lg: "gap-lg" };
const paddings = {
  none: "",
  lg: "p-xl",
  xl: "p-[clamp(1.5rem,5vw,2.5rem)]",
};

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  gap?: keyof typeof gaps;
  padding?: keyof typeof paddings;
}

/** Vertical flow of blocks, aligned to the start. */
export function Stack({
  gap = "md",
  padding = "none",
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col items-start",
        gaps[gap],
        paddings[padding],
        className,
      )}
      {...props}
    />
  );
}

export interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  gap?: keyof typeof gaps;
}

/** Row of inline items that wraps, such as a group of buttons. */
export function Cluster({ gap = "md", className, ...props }: ClusterProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center", gaps[gap], className)}
      {...props}
    />
  );
}
