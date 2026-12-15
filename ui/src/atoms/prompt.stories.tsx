import type { Meta, StoryObj } from "@storybook/react-vite";
import { Prompt } from "@/atoms/prompt";

const meta = {
  title: "Atoms/Prompt",
  component: Prompt,
  args: { user: "root@nullbreach", children: "auth login" },
} satisfies Meta<typeof Prompt>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const RootSymbol: Story = { args: { symbol: "#" } };
