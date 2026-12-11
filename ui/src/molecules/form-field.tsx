import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Label } from "@/atoms/label";

export interface FormFieldProps {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
  /** The control; give it the same `id` and `aria-describedby={describedBy(id)}`. */
  children: ReactNode;
}

export function describedBy(
  id: string,
  { hint, error }: { hint?: unknown; error?: unknown } = {},
) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(
    Boolean,
  );
  return ids.length ? ids.join(" ") : undefined;
}

/** Label, control, hint and error message wired together. */
export function FormField({
  id,
  label,
  hint,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-body-sm text-foreground-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
