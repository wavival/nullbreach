import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, TokenTable, group } from "@/foundations/token-kit";

const breakpoints = [
  { name: "sm", value: "480px" },
  { name: "md", value: "640px" },
  { name: "lg", value: "1024px" },
  { name: "xl", value: "1280px" },
  { name: "2xl", value: "1536px" },
];

const meta = { title: "Foundations/Layout" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Breakpoints, grid templates and stacking order. */
export const Scale: Story = {
  render: () => (
    <Page
      title="Layout"
      intro="Breakpoints are mobile first (sm:, md:...). Grid templates feed SplitLayout and SiteFooter; z-index tokens fix the stacking order of the header, menus, skip link and loader."
    >
      <section className="flex flex-col gap-md">
        <h2 className="font-mono text-h4 text-foreground">Breakpoints</h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-md p-0 md:grid-cols-5">
          {breakpoints.map((breakpoint) => (
            <li
              key={breakpoint.name}
              className="flex flex-col gap-2xs rounded border border-border bg-surface p-md"
            >
              <code className="font-mono text-body-sm text-foreground">
                {breakpoint.name}
              </code>
              <span className="font-mono text-tag text-foreground-muted">
                {breakpoint.value}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <TokenTable
        title="Grid templates"
        items={group("grid")}
        sample={() => (
          <span className="font-mono text-body-sm text-foreground-muted">
            grid-template-columns
          </span>
        )}
      />
      <TokenTable
        title="Stacking order"
        items={group("z")}
        sample={() => (
          <span className="font-mono text-body-sm text-foreground-muted">
            z-index
          </span>
        )}
      />
      <TokenTable
        title="Caret"
        items={group("caret")}
        sample={() => (
          <span className="font-mono text-body-sm text-foreground-muted">
            DisplayHeading cursor
          </span>
        )}
      />
    </Page>
  ),
};
