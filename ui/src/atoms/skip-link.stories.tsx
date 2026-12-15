import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkipLink } from "@/atoms/skip-link";

const meta = {
  title: "Atoms/SkipLink",
  component: SkipLink,
  args: { children: "Skip to content" },
  parameters: {
    docs: {
      description: {
        component: "Visible only on keyboard focus: press Tab in the canvas.",
      },
    },
  },
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
