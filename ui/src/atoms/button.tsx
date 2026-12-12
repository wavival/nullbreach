import {
  forwardRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { externalLinkProps, type LinkComponent } from "@/lib/link";

export type ButtonVariant = "primary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows the terminal `~/` prefix before the label. */
  prompt?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export interface ButtonProps
  extends
    CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> {
  href?: undefined;
}

export interface ButtonLinkProps extends CommonProps {
  href: string;
  external?: boolean;
  linkAs?: LinkComponent;
  "aria-label"?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
  ghost:
    "border border-border text-foreground hover:border-primary/60 hover:bg-surface-alt",
  outline:
    "border border-border text-foreground hover:border-primary hover:text-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-control-sm px-md text-body-sm",
  md: "min-h-control px-lg text-body",
  lg: "min-h-control-lg px-xl text-body-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<CommonProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(
    "inline-flex items-center justify-center gap-sm whitespace-nowrap rounded font-mono font-medium no-underline transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className,
  );
}

function Label({
  prompt,
  icon,
  children,
}: Pick<CommonProps, "prompt" | "icon" | "children">) {
  return (
    <>
      {icon}
      {prompt && <span aria-hidden="true">~/</span>}
      {children}
    </>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      prompt,
      fullWidth,
      icon,
      className,
      children,
      type = "button",
      disabled,
      onClick,
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={buttonClasses({ variant, size, fullWidth, className })}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          if (disabled) return;
          onClick?.(event);
        }}
        {...props}
      >
        <Label prompt={prompt} icon={icon}>
          {children}
        </Label>
      </button>
    );
  },
);

/** A link that looks like a button (calls to action, navigation). */
export function ButtonLink({
  href,
  external,
  linkAs: Link = "a",
  variant,
  size,
  prompt,
  fullWidth,
  icon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...externalLinkProps(external)}
      {...props}
    >
      <Label prompt={prompt} icon={icon}>
        {children}
      </Label>
    </Link>
  );
}
