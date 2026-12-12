import { cn } from "@/lib/cn";

export interface JsonBlockProps {
  /** Command echoed above the object, `cat stack.json`. */
  command?: string;
  entries: Record<string, string>;
  className?: string;
}

/** Syntax-coloured flat JSON object, as a terminal would print it. */
export function JsonBlock({ command, entries, className }: JsonBlockProps) {
  const keys = Object.keys(entries);
  return (
    <pre
      className={cn(
        "m-0 overflow-x-auto p-xl font-mono text-code leading-[1.9] text-foreground-muted",
        className,
      )}
    >
      {command && <span className="text-foreground-subtle">$ {command}</span>}
      {command && "\n"}
      {"{\n"}
      {keys.map((key, index) => (
        <span key={key}>
          {"  "}
          <b className="font-normal text-keyword">&quot;{key}&quot;</b>:{" "}
          <em className="text-primary not-italic">
            &quot;{entries[key]}&quot;
          </em>
          {index < keys.length - 1 ? ",\n" : "\n"}
        </span>
      ))}
      {"}"}
    </pre>
  );
}
