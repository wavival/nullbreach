import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProfileCard } from "@/molecules/profile-card";

const portrait =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'><rect width='1' height='1' fill='%231e293b'/></svg>";

const meta = {
  title: "Molecules/ProfileCard",
  component: ProfileCard,
  args: {
    image: { src: portrait, alt: "Portrait placeholder" },
    label: "$ whoami",
    name: "Valentina Ramírez",
    link: { href: "https://www.wavival.dev", label: "@wavival" },
    children: "Full-stack developer and author of NullBreach.",
  },
} satisfies Meta<typeof ProfileCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
