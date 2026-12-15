import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const meta = { title: "Foundations/Motion" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Durations and easing; all of them collapse under reduced motion. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Motion"
      intro="Short, functional transitions. With prefers-reduced-motion the durations drop to almost zero and the caret, loader and progress animations stop."
    >
      <TokenTable
        title="Durations and easing"
        items={[...group("motion"), ...group("ease")]}
        sample={(token) => (
          <span className="font-mono text-body-sm text-foreground-muted">
            {token.name.includes("ease")
              ? "transition-timing-function"
              : "transition-duration"}
          </span>
        )}
      />
      <section className="flex flex-col gap-md">
        <h2 className="font-mono text-h4 text-foreground">Animations</h2>
        <p className="font-mono text-body text-foreground">
          caret
          <span
            aria-hidden="true"
            className="ml-2xs inline-block h-[1em] w-(--nb-caret-width) animate-blink bg-primary align-(--nb-caret-offset)"
          />
        </p>
      </section>
    </Page>
  ),
};
