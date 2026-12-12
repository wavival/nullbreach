import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section } from "@/atoms/section";

const meta = {
  title: "Atoms/Section",
  component: Section,
  parameters: { layout: "fullscreen" },
  args: {
    "aria-label": "Example section",
    children: (
      <p className="font-mono text-body text-foreground">
        Section content at the content width.
      </p>
    ),
  },
  argTypes: {
    spacing: {
      control: "inline-radio",
      options: ["section", "hero", "end", "continued"],
    },
    tone: { control: "inline-radio", options: ["plain", "band"] },
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Band: Story = { args: { tone: "band", scanlines: true } };
export const Hero: Story = { args: { spacing: "hero", scanlines: true } };
