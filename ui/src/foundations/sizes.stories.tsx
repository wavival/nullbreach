import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const meta = { title: "Foundations/Sizes" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Fixed component sizes: controls, icons, avatars and widths. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Sizes"
      intro="Component dimensions. Size tokens are spacing utilities (size-control, min-h-control-lg, size-avatar); widths limit text and cards (max-w-prose, max-w-measure, max-w-card-width)."
    >
      <TokenTable
        title="Components"
        items={group("size")}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block max-w-full rounded border border-primary bg-surface-alt"
            style={{
              width: `var(${token.name})`,
              height: `min(var(${token.name}), 8rem)`,
            }}
          />
        )}
      />
      <TokenTable
        title="Widths"
        items={group("width")}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block h-dot max-w-full rounded-full bg-primary"
            style={{ width: `var(${token.name})` }}
          />
        )}
      />
    </Page>
  ),
};
