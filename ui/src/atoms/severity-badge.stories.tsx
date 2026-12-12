import type { Meta, StoryObj } from "@storybook/react-vite";
import { SeverityBadge, SeverityDot } from "@/atoms/severity-badge";

const meta = {
  title: "Atoms/SeverityBadge",
  component: SeverityBadge,
  args: { severity: "critical", children: "3" },
  argTypes: {
    severity: {
      control: "inline-radio",
      options: ["critical", "high", "medium", "low"],
    },
  },
} satisfies Meta<typeof SeverityBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllSeverities: Story = {
  render: () => (
    <div className="flex flex-wrap gap-lg">
      <SeverityBadge severity="critical">3</SeverityBadge>
      <SeverityBadge severity="high">7</SeverityBadge>
      <SeverityBadge severity="medium">12</SeverityBadge>
      <SeverityBadge severity="low">21</SeverityBadge>
    </div>
  ),
};
export const Dots: Story = {
  render: () => (
    <div className="flex gap-lg">
      <SeverityDot severity="critical" />
      <SeverityDot severity="high" />
      <SeverityDot severity="medium" />
      <SeverityDot severity="low" />
    </div>
  ),
};
