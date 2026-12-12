import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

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
