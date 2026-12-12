import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { contentWidth } from "@/lib/layout";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

/** Centred block with the content width, for content outside a Section. */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn(contentWidth, className)} {...props} />;
}
