import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const meta = { title: "Foundations/Typography" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Font families, the type scale and line heights. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Typography"
      intro="Monospace carries the terminal voice (headings, commands, labels); sans is for reading. Sizes are text-* utilities: text-display, text-h2, text-body, text-tag..."
    >
      <TokenTable
        title="Families"
        items={group("font")}
        sample={(token) => (
          <p
            className="text-h4 text-foreground"
            style={{ fontFamily: `var(${token.name})` }}
          >
            root@nullbreach:~$ scan ./src
          </p>
        )}
      />
      <TokenTable
        title="Sizes"
        items={group("text")}
        sample={(token) => (
          <p
            className="truncate font-mono text-foreground"
            style={{ fontSize: `var(${token.name})` }}
          >
            Find vulnerabilities
          </p>
        )}
      />
      <TokenTable
        title="Line heights"
        items={group("leading")}
        sample={(token) => (
          <p
            className="max-w-measure font-mono text-body text-foreground-muted"
            style={{ lineHeight: `var(${token.name})` }}
          >
            Static analysis combining deterministic detection with model
            reasoning, and findings with severity and remediation guidance.
          </p>
        )}
      />
    </Page>
  ),
};
