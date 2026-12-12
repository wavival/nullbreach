import type { Meta, StoryObj } from "@storybook/react-vite";
import { Surface } from "@/atoms/surface";

const meta = {
  title: "Atoms/Surface",
  component: Surface,
  args: { children: "Under the hood: modern and decoupled." },
} satisfies Meta<typeof Surface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Roomy: Story = { args: { padding: "lg", as: "article" } };
