import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type NoticeTone = "error" | "status";

export interface NoticeProps extends HTMLAttributes<HTMLParagraphElement> {
  tone?: NoticeTone;
}

/** Inline message announced to assistive technology (alert or status). */
export function Notice({ tone = "status", className, ...props }: NoticeProps) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "text-body",
        tone === "error" ? "text-danger" : "text-foreground-muted",
        className,
      )}
      {...props}
    />
  );
}
