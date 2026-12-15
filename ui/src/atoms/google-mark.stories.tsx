import type { Meta, StoryObj } from "@storybook/react-vite";
import { GoogleMark } from "@/atoms/google-mark";

const meta = {
  title: "Atoms/GoogleMark",
  component: GoogleMark,
} satisfies Meta<typeof GoogleMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
