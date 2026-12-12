import type { Meta, StoryObj } from "@storybook/react-vite";
import { Eyebrow } from "@/atoms/eyebrow";

const meta = {
  title: "Atoms/Eyebrow",
  component: Eyebrow,
  args: { children: "✦ AI-powered cybersecurity assistant" },
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
