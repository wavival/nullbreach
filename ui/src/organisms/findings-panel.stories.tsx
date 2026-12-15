import type { Meta, StoryObj } from "@storybook/react-vite";
import { FindingsPanel } from "@/organisms/findings-panel";

const meta = {
  title: "Organisms/FindingsPanel",
  component: FindingsPanel,
  args: {
    label: "Findings summary",
    counts: { critical: 3, high: 7, medium: 12, low: 21 },
    findings: [
      {
        severity: "critical",
        title: "SQL injection",
        location: "api/users.ts:42",
      },
      { severity: "high", title: "XSS", location: "render.tsx:88" },
      { severity: "medium", title: "weak JWT alg", location: "auth.ts:13" },
    ],
    progress: { value: 72, label: "scanning… 72%" },
  },
} satisfies Meta<typeof FindingsPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutProgress: Story = { args: { progress: undefined } };
