import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "@/atoms/input";
import { Label } from "@/atoms/label";

const meta = {
  title: "Atoms/Input",
  component: Input,
  render: (args) => (
    <div className="flex max-w-card-width flex-col gap-sm">
      <Label htmlFor="story-input">Email</Label>
      <Input id="story-input" {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { type: "email", placeholder: "you@example.com" },
};
export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "not-an-email" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "locked" },
};
