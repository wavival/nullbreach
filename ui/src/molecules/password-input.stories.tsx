import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "@/atoms/label";
import { PasswordInput } from "@/molecules/password-input";

const meta = {
  title: "Molecules/PasswordInput",
  component: PasswordInput,
  render: (args) => (
    <div className="flex max-w-card-width flex-col gap-sm">
      <Label htmlFor="story-password">Password</Label>
      <PasswordInput id="story-password" {...args} />
    </div>
  ),
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Spanish: Story = {
  args: {
    showLabel: "Mostrar contraseña",
    hideLabel: "Ocultar contraseña",
    showText: "mostrar",
    hideText: "ocultar",
  },
};
