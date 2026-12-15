import type { Meta, StoryObj } from "@storybook/react-vite";
import { TerminalLink } from "@/atoms/terminal-link";
import { MobileMenu } from "@/molecules/mobile-menu";

const meta = {
  title: "Molecules/MobileMenu",
  component: MobileMenu,
  args: {
    label: "Open menu",
    children: (
      <>
        <TerminalLink href="#features">features</TerminalLink>
        <TerminalLink href="#how-it-works">how-it-works</TerminalLink>
      </>
    ),
  },
  parameters: { layout: "centered" },
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
