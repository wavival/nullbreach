import type { Meta, StoryObj } from "@storybook/react-vite";
import { OutputBlock } from "@/molecules/output-block";

const meta = {
  title: "Molecules/OutputBlock",
  component: OutputBlock,
  args: { children: "Critical: eval of untrusted input at api/users.ts:42." },
} satisfies Meta<typeof OutputBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
