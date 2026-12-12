import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/atoms/button";
import { SiteFooter } from "@/organisms/site-footer";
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

export const Header: Story = {};

export const Footer: Story = {
  render: () => (
    <SiteFooter
      brandHref="#"
      tagline="AI-powered cybersecurity assistant."
      groups={[
        {
          label: "Product resources",
          title: "Resources",
          links: [
            {
              label: "repository",
              href: "https://github.com/wavival/nullbreach",
              external: true,
            },
            { label: "landing", href: "#" },
          ],
        },
      ]}
      bottom="MIT · © 2026 NullBreach"
    />
  ),
};
