import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { inputClasses } from "@/atoms/input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Monospaced text, for source code. */
  code?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ code, className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          inputClasses,
          "p-md",
          code && "font-mono text-code",
          className,
        )}
        {...props}
      />
    );
  },
);
