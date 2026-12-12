import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconTile } from "@/atoms/icon-tile";

export interface Step {
  command: ReactNode;
  title: ReactNode;
  description: ReactNode;
}

export interface StepListProps {
  steps: Step[];
  /** Program name before each command. */
  program?: string;
  className?: string;
}

/** Numbered steps, one card each, three across on wide screens. */
export function StepList({
  steps,
  program = "nullbreach",
  className,
}: StepListProps) {
  return (
    <ol
      className={cn("m-0 grid list-none gap-lg p-0 md:grid-cols-3", className)}
    >
      {steps.map((step, index) => (
        <li
          key={index}
          className="flex flex-col gap-md rounded border border-border bg-surface/80 p-xl transition duration-150 hover:-translate-y-0.5 hover:border-primary/50"
        >
          <IconTile size="sm" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </IconTile>
          <p className="font-mono text-body-sm text-foreground-muted">
            <b className="text-primary">$</b> {program} {step.command}
          </p>
          <h3 className="font-mono text-body-lg font-medium text-foreground">
            {step.title}
          </h3>
          <p className="text-body-sm leading-relaxed text-foreground-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
