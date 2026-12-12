import type { Meta, StoryObj } from "@storybook/react-vite";
import { FeatureCard } from "@/molecules/feature-card";

const meta = {
  title: "Molecules/FeatureCard",
  component: FeatureCard,
  args: {
    command: "nullbreach analyze",
    icon: "⌗",
    title: "Code analyzer",
    children:
      "Submit source code and get static-analysis findings ranked by severity.",
  },
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
