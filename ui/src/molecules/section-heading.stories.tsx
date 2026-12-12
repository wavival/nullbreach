import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeading } from "@/molecules/section-heading";

const meta = {
  title: "Molecules/SectionHeading",
  component: SectionHeading,
  args: {
    label: "$ ls ./tools",
    title: "Offensive and defensive security, in one place",
    description: "Tools for developers and security teams.",
  },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Card: Story = {};
export const Plain: Story = {
  args: {
    variant: "plain",
    label: "$ history --steps",
    description: undefined,
  },
};
