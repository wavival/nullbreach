import type { Meta, StoryObj } from "@storybook/react-vite";
import { Brand } from "@/atoms/brand";

const meta = { title: "Atoms/Brand", component: Brand } satisfies Meta<
  typeof Brand
>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const AsLink: Story = { args: { href: "#" } };
