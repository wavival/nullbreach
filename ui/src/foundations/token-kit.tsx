import type { ReactNode } from "react";
import tokensCss from "@/styles/tokens.css?raw";

export interface Token {
  name: string;
  value: string;
}

const root = tokensCss.slice(
  tokensCss.indexOf(":root {"),
  tokensCss.indexOf("@media"),
);

/** Every `--nb-*` custom property of `:root` in tokens.css, in file order. */
export const tokens: Token[] = [
  ...root.matchAll(/(--nb-[a-z0-9-]+):\s*([^;]+);/g),
].map(([, name = "", value = ""]) => ({
  name,
  value: value.replace(/\s+/g, " ").trim(),
}));

/** Tokens whose name starts with `--nb-<group>-`. */
export function group(prefix: string): Token[] {
  return tokens.filter((token) => token.name.startsWith(`--nb-${prefix}-`));
}

export function Page({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-xl">
      <header className="flex flex-col gap-sm">
        <h1 className="font-mono text-h2 text-foreground">{title}</h1>
        <p className="max-w-measure text-body text-foreground-muted">{intro}</p>
      </header>
      {children}
    </div>
  );
}

export function TokenName({ token }: { token: Token }) {
  return (
    <span className="flex flex-col gap-2xs">
      <code className="font-mono text-body-sm text-foreground">
        {token.name}
      </code>
      <span className="font-mono text-tag text-foreground-muted">
        {token.value}
      </span>
    </span>
  );
}

export function TokenTable({
  title,
  items,
  sample,
}: {
  title: string;
  items: Token[];
  sample: (token: Token) => ReactNode;
}) {
  return (
    <section className="flex flex-col gap-md">
      <h2 className="font-mono text-h4 text-foreground">{title}</h2>
      <ul className="m-0 flex list-none flex-col gap-md p-0">
        {items.map((token) => (
          <li
            key={token.name}
            className="grid grid-cols-1 items-center gap-md rounded border border-border bg-surface p-md md:grid-cols-3"
          >
            <TokenName token={token} />
            <div className="min-w-0 md:col-span-2">{sample(token)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
