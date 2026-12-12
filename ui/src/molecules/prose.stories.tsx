import type { Meta, StoryObj } from "@storybook/react-vite";
import { Prose } from "@/molecules/prose";

const meta = {
  title: "Molecules/Prose",
  component: Prose,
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
      <blockquote>Every surface renders from the design system.</blockquote>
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
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Document: Story = {};
