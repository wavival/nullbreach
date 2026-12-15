import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { inputClasses } from "@/lib/field";

export { inputClasses };

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return <input ref={ref} className={cn(inputClasses, className)} {...props} />;
});
