import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/atoms/button";
import { Cluster } from "@/atoms/cluster";

const meta = {
  title: "Atoms/Cluster",
  component: Cluster,
  args: {
    children: (
      <>
        <Button prompt>sign in</Button>
        <Button variant="ghost" prompt>
          API documentation
        </Button>
      </>
    ),
  },
  argTypes: { gap: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Cluster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wrapping: Story = {};
export const NoWrap: Story = { args: { nowrap: true } };
