import type { Meta, StoryObj } from "@storybook/react-vite";
import { JsonBlock } from "@/molecules/json-block";

const meta = {
  title: "Molecules/JsonBlock",
  component: JsonBlock,
  args: {
    command: "cat stack.json",
    entries: {
      backend: "Prisma · PostgreSQL",
      frontend: "Next.js · TypeScript",
      ai: "OpenAI API",
      auth: "JWT stateless",
    },
  },
} satisfies Meta<typeof JsonBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
