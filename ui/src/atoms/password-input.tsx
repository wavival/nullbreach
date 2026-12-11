"use client";

import { forwardRef, useState } from "react";
import { cn } from "@/lib/cn";
import { inputClasses, type InputProps } from "@/atoms/input";

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  showLabel?: string;
  hideLabel?: string;
}

/** Password field with a show/hide toggle; labels are passed in for i18n. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      showLabel = "Show password",
      hideLabel = "Hide password",
      className,
      ...props
    },
    ref,
  ) {
    const [visible, setVisible] = useState(false);
    return (
      <span className="relative block">
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn(inputClasses, "pr-16", className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          className="absolute right-sm top-1/2 inline-flex min-h-6 min-w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded border-0 bg-transparent px-xs font-mono text-body-sm text-foreground-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          {visible ? "hide" : "show"}
        </button>
      </span>
    );
  },
);
