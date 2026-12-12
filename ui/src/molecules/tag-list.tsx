import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Tag } from "@/atoms/tag";

export interface TagListProps {
  items: ReactNode[];
  label?: string;
  className?: string;
}

export function TagList({ items, label, className }: TagListProps) {
  return (
    <ul
      aria-label={label}
      className={cn("m-0 flex list-none flex-wrap gap-sm p-0", className)}
    >
      {items.map((item, index) => (
        <li key={index}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
