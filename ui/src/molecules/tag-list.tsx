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
    <ul aria-label={label} className={cn("flex flex-wrap gap-sm", className)}>
      {items.map((item, index) => (
        <li key={index}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
