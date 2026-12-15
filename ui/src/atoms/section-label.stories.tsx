import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionLabel } from "@/atoms/section-label";

const meta = {
  title: "Atoms/SectionLabel",
  component: SectionLabel,
  args: { children: "$ ls ./tools" },
} satisfies Meta<typeof SectionLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
