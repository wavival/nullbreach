import type { Meta, StoryObj } from "@storybook/react-vite";
import { BulletList } from "@/molecules/bullet-list";

const meta = {
  title: "Molecules/BulletList",
  component: BulletList,
  args: {
    items: [
      "Static analysis combining deterministic detection with model reasoning.",
      "Per-user persistent conversation history.",
      "Findings with severity and remediation guidance.",
    ],
  },
} satisfies Meta<typeof BulletList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
