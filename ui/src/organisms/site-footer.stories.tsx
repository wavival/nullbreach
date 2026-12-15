import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "@/organisms/site-footer";

const meta = {
  title: "Organisms/SiteFooter",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  args: {
    brandHref: "#",
    tagline: "AI-powered cybersecurity assistant.",
    groups: [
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
    ],
    bottom: "MIT · © 2026 NullBreach",
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const App: Story = {};
export const Landing: Story = {
  args: {
    groups: [
      {
        label: "Product links",
        title: "Product",
        links: [
          { label: "features", href: "#features" },
          { label: "how-it-works", href: "#how-it-works" },
          { label: "login", href: "#login" },
        ],
      },
      {
        label: "Resources",
        title: "Resources",
        links: [{ label: "api-docs", href: "#api" }],
      },
    ],
    bottomLinks: {
      label: "Author profiles",
      links: [
        {
          label: "instagram",
          href: "https://instagram.com/wavival",
          external: true,
        },
        { label: "portfolio", href: "https://www.wavival.dev", external: true },
      ],
    },
    bottom: "MIT · © 2026 NullBreach · Valentina Ramírez",
  },
};
