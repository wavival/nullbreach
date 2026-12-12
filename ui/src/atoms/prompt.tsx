import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PromptProps extends HTMLAttributes<HTMLParagraphElement> {
  user?: string;
  path?: string;
  /** `$` (default) or `#`, the comment marker used by section headings. */
  symbol?: "$" | "#";
  children?: ReactNode;
}

/** Terminal prompt line: `root@nullbreach:~$ <command>`. */
export function Prompt({
  user,
  path = "~",
  symbol = "$",
  className,
  children,
  ...props
}: PromptProps) {
  return (
    <p
      className={cn("font-mono text-body-sm text-primary", className)}
      {...props}
    >
      {user && (
        <>
          {user}:{path}
        </>
      )}
      {symbol}
      {children !== undefined && <> {children}</>}
    </p>
  );
}
