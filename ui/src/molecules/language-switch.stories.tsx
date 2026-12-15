import type { Meta, StoryObj } from "@storybook/react-vite";
import { LanguageSwitch } from "@/molecules/language-switch";

const meta = {
  title: "Molecules/LanguageSwitch",
  component: LanguageSwitch,
  args: {
    label: "Language",
    options: [
      { lang: "es", href: "#es", label: "es", current: true },
      { lang: "en", href: "#en", label: "en" },
    ],
  },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
