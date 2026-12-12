import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "@/atoms/tag";

const meta = {
  title: "Atoms/Tag",
  component: Tag,
  args: { children: "● SQL injection" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
