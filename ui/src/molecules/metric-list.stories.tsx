import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetricList } from "@/molecules/metric-list";

const meta = {
  title: "Molecules/MetricList",
  component: MetricList,
  args: {
    items: [
      { value: "OWASP", label: "Top 10 coverage" },
      { value: "AI", label: "Specialized chat" },
      { value: "SAST", label: "Code analysis" },
    ],
  },
} satisfies Meta<typeof MetricList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
