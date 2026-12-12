import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BulletListProps {
  items: ReactNode[];
  className?: string;
}

/** List whose items start with a `>` prompt. */
export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cn("m-0 grid list-none gap-sm p-0", className)}>
      {items.map((item, index) => (
        <li key={index} className="text-body text-foreground-muted">
          <b aria-hidden="true" className="text-primary">
            &gt;{" "}
          </b>
          {item}
        </li>
      ))}
    </ul>
  );
}
