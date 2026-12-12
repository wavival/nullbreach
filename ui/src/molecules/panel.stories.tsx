import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel } from "@/molecules/panel";

const meta = {
  title: "Molecules/Panel",
  component: Panel,
  args: {
    as: "aside",
    command: "history --recent",
    heading: "Recent questions",
    children: (
      <p className="mt-sm text-body text-foreground-muted">
        Your last ten questions will appear here.
      </p>
    ),
  },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
