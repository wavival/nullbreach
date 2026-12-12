import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notice } from "@/atoms/notice";

const meta = {
  title: "Atoms/Notice",
  component: Notice,
  args: { children: "Analysis queued." },
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Status: Story = {};
export const Failure: Story = {
  args: { tone: "error", children: "Code is required." },
};
