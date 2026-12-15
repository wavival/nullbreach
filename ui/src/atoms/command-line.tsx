import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CommandLineProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Shell user and host, `root@nullbreach`. */
  user?: string;
  path?: string;
  /** The command after the `$`. */
  children?: ReactNode;
}

/** A shell prompt line: `root@nullbreach:~$ scan --target ./src`. */
export function CommandLine({
  user = "root@nullbreach",
  path = "~",
  className,
  children,
  ...props
}: CommandLineProps) {
  return (
    <p
      className={cn("font-mono text-body-sm text-foreground-muted", className)}
      {...props}
    >
      <span className="text-primary">{user}</span>:
      <span className="text-keyword">{path}</span>$ {children}
    </p>
  );
}
