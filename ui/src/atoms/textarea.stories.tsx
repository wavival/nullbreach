import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "@/atoms/label";
import { Textarea } from "@/atoms/textarea";

const meta = {
  title: "Atoms/Textarea",
  component: Textarea,
  render: (args) => (
    <div className="flex max-w-card-width flex-col gap-sm">
      <Label htmlFor="story-textarea">Source code</Label>
      <Textarea id="story-textarea" rows={4} {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultValue: "Describe the issue." } };
export const Code: Story = {
  args: { code: true, defaultValue: "eval(input)" },
};
