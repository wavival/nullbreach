import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "@/atoms/text";

const meta = {
  title: "Atoms/Text",
  component: Text,
  args: {
    children:
      "NullBreach pairs an AI chat with static code analysis to reason about OWASP.",
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Muted: Story = { args: { tone: "muted" } };
export const Lead: Story = { args: { lead: true, marker: "# " } };
