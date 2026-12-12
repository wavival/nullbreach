import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const meta = { title: "Foundations/Radius and shadow" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Corner radii, elevation and the surface patterns. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Radius and shadow"
      intro="One small radius for every box (rounded) and a pill for tags and dots (rounded-full). Shadows lift windows and menus; glow marks the primary action."
    >
      <TokenTable
        title="Radius"
        items={group("radius")}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block size-control-lg border border-primary bg-surface-alt"
            style={{ borderRadius: `var(${token.name})` }}
          />
        )}
      />
      <TokenTable
        title="Shadow"
        items={group("shadow")}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block h-control-lg w-avatar rounded border border-border bg-surface"
            style={{ boxShadow: `var(${token.name})` }}
          />
        )}
      />
      <TokenTable
        title="Patterns"
        items={[...group("gradient"), ...group("pattern")]}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block h-avatar-sm rounded border border-border bg-bg"
            style={{ backgroundImage: `var(${token.name})` }}
          />
        )}
      />
    </Page>
  ),
};
