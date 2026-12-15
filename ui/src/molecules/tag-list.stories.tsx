import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagList } from "@/molecules/tag-list";

const meta = {
  title: "Molecules/TagList",
  component: TagList,
  args: {
    label: "Detected findings",
    items: [
      "● SQL injection",
      "● XSS",
      "● hardcoded secrets",
      "● insecure error handling",
    ],
  },
} satisfies Meta<typeof TagList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
