import type { Meta, StoryObj } from "@storybook/react-vite";
import { Brand } from "@/atoms/brand";
import { Button, ButtonLink } from "@/atoms/button";
import { GoogleMark } from "@/atoms/google-mark";
import { Input } from "@/atoms/input";
import { Label } from "@/atoms/label";
import { PasswordInput } from "@/atoms/password-input";
import { Prompt } from "@/atoms/prompt";
import { SeverityBadge } from "@/atoms/severity-badge";
import { Tag } from "@/atoms/tag";
import { TerminalLink } from "@/atoms/terminal-link";

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: { children: "sign in" },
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
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = {
  render: () => (
    <ButtonLink href="#features" variant="ghost" prompt>
      see features
    </ButtonLink>
  ),
};

export const Wordmark: Story = {
  render: () => (
    <div className="flex flex-col gap-md">
      <Brand />
      <Brand href="#" size="sm" />
    </div>
  ),
};

export const Fields: Story = {
  render: () => (
    <div className="flex max-w-[24rem] flex-col gap-md">
      <Label htmlFor="story-email">Email</Label>
      <Input id="story-email" type="email" />
      <Label htmlFor="story-password">Password</Label>
      <PasswordInput id="story-password" />
    </div>
  ),
};

export const Severities: Story = {
  render: () => (
    <div className="flex gap-lg">
      <SeverityBadge severity="critical">3</SeverityBadge>
      <SeverityBadge severity="high">7</SeverityBadge>
      <SeverityBadge severity="medium">12</SeverityBadge>
      <SeverityBadge severity="low">21</SeverityBadge>
    </div>
  ),
};

export const Terminal: Story = {
  render: () => (
    <div className="flex flex-col gap-md">
      <Prompt user="root@nullbreach">auth login</Prompt>
      <div className="flex gap-lg">
        <TerminalLink href="#chat" current>
          chat
        </TerminalLink>
        <TerminalLink href="#analyze">analyze</TerminalLink>
      </div>
      <Tag>● SQL injection</Tag>
    </div>
  ),
};
