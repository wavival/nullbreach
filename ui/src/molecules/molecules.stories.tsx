import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "@/atoms/input";
import { Notice } from "@/atoms/notice";
import { Textarea } from "@/atoms/textarea";
import { OutputBlock } from "@/molecules/output-block";
import { Prose } from "@/molecules/prose";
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

export const Analyzer: Story = {
  render: () => (
    <div className="flex max-w-[36rem] flex-col gap-md">
      <label htmlFor="story-code">Source code</label>
      <Textarea id="story-code" code rows={4} defaultValue="eval(input)" />
      <Notice tone="error">Code is required.</Notice>
      <Notice>Analysis queued.</Notice>
      <OutputBlock>Critical: eval of untrusted input.</OutputBlock>
    </div>
  ),
};

export const Document: Story = {
  render: () => (
    <Prose>
      <h1>Getting started</h1>
      <p>
        Run <code>pnpm run setup</code>, then read the{" "}
        <a href="#api">API reference</a>.
      </p>
      <ul>
        <li>Node.js 24</li>
        <li>pnpm 11</li>
      </ul>
      <pre>
        <code>docker compose up --build</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Port</th>
            <th>Service</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3002</td>
            <td>web</td>
          </tr>
        </tbody>
      </table>
    </Prose>
  ),
};
