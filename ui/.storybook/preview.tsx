import type { Preview } from "@storybook/react-vite";
import "@/styles/index.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    backgrounds: { disable: true },
  },
  decorators: [
    (Story) => (
      <div className="bg-bg p-lg font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
};

export default preview;
