import type { Meta, StoryObj } from "@storybook/react-vite";
import { WindowFrame } from "@/atoms/window-frame";

const meta = {
  title: "Atoms/WindowFrame",
  component: WindowFrame,
  args: {
    title: "nullbreach / scan",
    children: (
      <p className="text-body text-foreground-muted">root@nullbreach:~$ scan</p>
    ),
  },
} satisfies Meta<typeof WindowFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Interactive: Story = { args: { interactive: true } };
export const Unpadded: Story = { args: { padded: false } };
