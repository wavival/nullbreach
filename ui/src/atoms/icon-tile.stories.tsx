import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconTile } from "@/atoms/icon-tile";

const meta = {
  title: "Atoms/IconTile",
  component: IconTile,
  args: { children: "⌗" },
} satisfies Meta<typeof IconTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};
export const Small: Story = { args: { size: "sm", children: "01" } };
