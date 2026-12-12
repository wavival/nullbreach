import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, group, type Token } from "@/foundations/token-kit";

const meta = { title: "Foundations/Colors" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Swatch({ token }: { token: Token }) {
  return (
    <li className="flex flex-col gap-sm rounded border border-border bg-surface p-md">
      <span
        aria-hidden="true"
        className="block h-control-lg rounded border border-border"
        style={{ background: `var(${token.name})` }}
      />
      <code className="font-mono text-body-sm text-foreground">
        {token.name}
      </code>
      <span className="font-mono text-tag text-foreground-muted">
        {token.value}
      </span>
    </li>
  );
}

const families = [
  [
    "Surfaces and text",
    (t: Token) => /-(bg|surface|border|ink|muted|subtle)/.test(t.name),
  ],
  ["Brand", (t: Token) => /-(primary|secondary|keyword)/.test(t.name)],
  ["Status", (t: Token) => /-(danger|success)$/.test(t.name)],
  ["Severity", (t: Token) => t.name.includes("-severity-")],
] as const;

/** Every colour role of the single dark theme. Components use only these. */
export const Palette: Story = {
  render: () => (
    <Page
      title="Colors"
      intro="NullBreach has one dark theme. Each role maps to a Tailwind colour (bg-surface, text-foreground-muted, border-border...). Never use a raw hex value in a component."
    >
      {families.map(([title, match]) => (
        <section key={title} className="flex flex-col gap-md">
          <h2 className="font-mono text-h4 text-foreground">{title}</h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-md p-0 md:grid-cols-4">
            {group("color")
              .filter(match)
              .map((token) => (
                <Swatch key={token.name} token={token} />
              ))}
          </ul>
        </section>
      ))}
    </Page>
  ),
};
