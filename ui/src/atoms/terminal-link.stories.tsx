import type { Meta, StoryObj } from "@storybook/react-vite";
import { TerminalLink } from "@/atoms/terminal-link";

const meta = {
  title: "Atoms/TerminalLink",
  component: TerminalLink,
  args: { href: "#chat", children: "chat" },
} satisfies Meta<typeof TerminalLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Current: Story = { args: { current: true } };
export const External: Story = {
  args: {
    href: "https://github.com/wavival/nullbreach",
    external: true,
    children: "repository",
  },
};
