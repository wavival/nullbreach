import type { Meta, StoryObj } from "@storybook/react-vite";
import { Container } from "@/atoms/container";

const meta = {
  title: "Atoms/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <p className="rounded border border-border bg-surface-alt p-md font-mono text-body-sm text-foreground">
        Content width with side gutters.
      </p>
    ),
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
