import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageLoader } from "@/atoms/page-loader";

const meta = {
  title: "Atoms/PageLoader",
  component: PageLoader,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
