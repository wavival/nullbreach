import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid, GridItem } from "@/atoms/grid";

const Cell = ({ children }: { children: string }) => (
  <div className="rounded border border-border bg-surface-alt p-md font-mono text-body-sm text-foreground">
    {children}
  </div>
);

const meta = {
  title: "Atoms/Grid",
  component: Grid,
  render: () => (
    <Grid>
      <GridItem>
        <Cell>third</Cell>
      </GridItem>
      <GridItem>
        <Cell>third</Cell>
      </GridItem>
      <GridItem>
        <Cell>third</Cell>
      </GridItem>
      <GridItem span="half">
        <Cell>half</Cell>
      </GridItem>
      <GridItem span="half">
        <Cell>half</Cell>
      </GridItem>
      <GridItem span="full">
        <Cell>full</Cell>
      </GridItem>
    </Grid>
  ),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spans: Story = {};
