import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "@/atoms/stack";

const Box = ({ children }: { children: string }) => (
  <div className="rounded border border-border bg-surface-alt p-md font-mono text-body-sm text-foreground">
    {children}
  </div>
);

const meta = {
  title: "Atoms/Stack",
  component: Stack,
  args: {
    children: (
      <>
        <Box>first</Box>
        <Box>second</Box>
        <Box>third</Box>
      </>
    ),
  },
  argTypes: {
    gap: { control: "inline-radio", options: ["sm", "md", "lg"] },
    padding: { control: "inline-radio", options: ["none", "lg", "xl"] },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Padded: Story = { args: { gap: "lg", padding: "xl" } };
