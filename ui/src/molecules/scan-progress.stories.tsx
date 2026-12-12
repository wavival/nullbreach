import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScanProgress } from "@/molecules/scan-progress";

const meta = {
  title: "Molecules/ScanProgress",
  component: ScanProgress,
  args: { value: 72, label: "scanning… 72%" },
} satisfies Meta<typeof ScanProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Complete: Story = { args: { value: 100, label: "done 100%" } };
