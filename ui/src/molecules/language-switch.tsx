import { cn } from "@/lib/cn";

export interface LanguageOption {
  lang: string;
  href: string;
  label: string;
  current?: boolean;
}

export interface LanguageSwitchProps {
  options: LanguageOption[];
  label?: string;
  className?: string;
}

/** Segmented links between the language versions of a page. */
export function LanguageSwitch({
  options,
  label = "Language / Idioma",
  className,
}: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded border border-border p-0.5 font-mono text-body-sm uppercase",
        className,
      )}
    >
      {options.map((option) => (
        <a
          key={option.lang}
          href={option.href}
          lang={option.lang}
          aria-current={option.current ? "page" : undefined}
          className="grid h-6.5 min-w-7.5 place-items-center rounded-xs text-foreground-muted no-underline hover:text-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
        >
          {option.label}
        </a>
      ))}
    </div>
  );
}
