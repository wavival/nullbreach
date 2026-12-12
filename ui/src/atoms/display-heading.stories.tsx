import type { Meta, StoryObj } from "@storybook/react-vite";
import { DisplayHeading } from "@/atoms/display-heading";

const meta = {
  title: "Atoms/DisplayHeading",
  component: DisplayHeading,
  args: { children: "Find vulnerabilities before attackers do." },
} satisfies Meta<typeof DisplayHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Display: Story = { args: { level: 1, caret: true } };
export const Section: Story = { args: { level: 2 } };
export const Card: Story = { args: { level: 3, size: "card", prompt: false } };
