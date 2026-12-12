import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "@/atoms/label";

const meta = {
  title: "Atoms/Label",
  component: Label,
  args: { children: "Email", htmlFor: "story-label-target" },
  render: (args) => (
    <div className="flex flex-col gap-sm">
      <Label {...args} />
      <input id="story-label-target" className="sr-only" />
    </div>
  ),
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
