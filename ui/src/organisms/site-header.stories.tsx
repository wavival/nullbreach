import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/atoms/button";
import { SiteHeader } from "@/organisms/site-header";

const meta = {
  title: "Organisms/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
  args: {
    brandHref: "#",
    navLabel: "Application navigation",
    items: [
      { label: "chat", href: "#chat", current: true },
      { label: "analyze", href: "#analyze" },
    ],
    actions: (
      <Button variant="ghost" size="sm">
        Sign out
      </Button>
    ),
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const App: Story = {};
export const Landing: Story = {
  args: {
    width: "content",
    navLabel: "Main navigation",
    items: [
      { label: "features", href: "#features" },
      { label: "how-it-works", href: "#how-it-works" },
      {
        label: "project",
        href: "https://github.com/wavival/nullbreach",
        external: true,
      },
    ],
    actions: undefined,
    languages: [
      { lang: "es", href: "#es", label: "es" },
      { lang: "en", href: "#en", label: "en", current: true },
    ],
    cta: { label: "sign in", href: "#login" },
    menuLabel: "Open menu",
  },
};
