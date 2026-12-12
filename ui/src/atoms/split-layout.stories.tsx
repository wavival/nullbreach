import type { Meta, StoryObj } from "@storybook/react-vite";
import { SplitLayout } from "@/atoms/split-layout";

const Pane = ({ children }: { children: string }) => (
  <div className="rounded border border-border bg-surface-alt p-md font-mono text-body-sm text-foreground">
    {children}
  </div>
);

const meta = {
  title: "Atoms/SplitLayout",
  component: SplitLayout,
  args: {
    children: (
      <>
        <Pane>main</Pane>
        <Pane>aside</Pane>
      </>
    ),
  },
} satisfies Meta<typeof SplitLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
