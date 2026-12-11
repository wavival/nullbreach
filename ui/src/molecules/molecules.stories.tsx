import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "@/atoms/input";
import { SeverityBadge } from "@/atoms/severity-badge";
import { FormField, describedBy } from "@/molecules/form-field";
import { Panel } from "@/molecules/panel";
import { TagList } from "@/molecules/tag-list";
import { WindowFrame } from "@/molecules/window-frame";

const meta = {
  title: "Molecules/WindowFrame",
  component: WindowFrame,
  args: { title: "nullbreach / scan" },
} satisfies Meta<typeof WindowFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Window: Story = {
  args: {
    children: (
      <div className="flex gap-lg">
        <SeverityBadge severity="critical">3</SeverityBadge>
        <SeverityBadge severity="high">7</SeverityBadge>
      </div>
    ),
  },
};

export const Interactive: Story = {
  args: { interactive: true, children: <p>Hover me.</p> },
};

export const PanelWithHistory: Story = {
  render: () => (
    <Panel as="aside" command="history --recent" heading="Recent questions">
      <p className="mt-sm text-body text-foreground-muted">
        Your last ten questions will appear here.
      </p>
    </Panel>
  ),
};

export const Field: Story = {
  render: () => (
    <FormField
      id="story-field"
      label="Email"
      hint="We never share it."
      error="Enter a valid email."
    >
      <Input
        id="story-field"
        aria-invalid
        aria-describedby={describedBy("story-field", {
          hint: true,
          error: true,
        })}
      />
    </FormField>
  ),
};

export const Tags: Story = {
  render: () => (
    <TagList label="Detected issues" items={["● SQL injection", "● XSS"]} />
  ),
};
