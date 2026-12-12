import type { Meta, StoryObj } from "@storybook/react-vite";
import { CommandLine } from "@/atoms/command-line";

const meta = {
  title: "Atoms/CommandLine",
  component: CommandLine,
  args: { children: "scan --target ./src" },
} satisfies Meta<typeof CommandLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const CustomUser: Story = {
  args: { user: "dev@laptop", path: "~/app" },
};
