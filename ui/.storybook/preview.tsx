import type { Preview } from "@storybook/react-vite";
import "@/styles/index.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          "Foundations",
          [
            "Colors",
            "Typography",
            "Spacing",
            "Sizes",
            "Radius and shadow",
            "Motion",
            "Layout",
          ],
          "Atoms",
          "Molecules",
          "Organisms",
        ],
      },
    },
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
