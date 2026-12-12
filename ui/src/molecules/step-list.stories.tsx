import type { Meta, StoryObj } from "@storybook/react-vite";
import { StepList } from "@/molecules/step-list";

const meta = {
  title: "Molecules/StepList",
  component: StepList,
  args: {
    steps: [
      {
        command: "auth login",
        title: "Create your account",
        description: "Register and sign in.",
      },
      {
        command: "scan ./src",
        title: "Ask or analyze",
        description: "Open a chat or send code.",
      },
      {
        command: "patch --apply",
        title: "Act on findings",
        description: "Apply the mitigations.",
      },
    ],
  },
} satisfies Meta<typeof StepList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
