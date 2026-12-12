import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, ButtonLink } from "@/atoms/button";
import { GoogleMark } from "@/atoms/google-mark";

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: { children: "sign in" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "ghost", "outline"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary", prompt: true } };
export const Ghost: Story = { args: { variant: "ghost", prompt: true } };
export const Outline: Story = {
  args: {
    variant: "outline",
    icon: <GoogleMark />,
    children: "Continue with Google",
  },
};
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-md">
      <Button size="sm">small</Button>
      <Button size="md">medium</Button>
      <Button size="lg">large</Button>
    </div>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = {
  render: () => (
    <ButtonLink href="#features" variant="ghost" prompt>
      see features
    </ButtonLink>
  ),
};
