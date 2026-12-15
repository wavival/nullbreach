import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const meta = { title: "Foundations/Spacing" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** The spacing scale and the fluid page rhythm. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Spacing"
      intro="Spacing tokens back every p-*, m-*, gap-* and inset utility: p-lg, gap-md, py-section, p-frame. The fluid ones (section, hero, panel, frame, card) scale with the viewport."
    >
      <TokenTable
        title="Scale"
        items={group("space")}
        sample={(token) => (
          <span
            aria-hidden="true"
            className="block h-dot rounded-full bg-primary"
            style={{ width: `var(${token.name})` }}
          />
        )}
      />
    </Page>
  ),
};
