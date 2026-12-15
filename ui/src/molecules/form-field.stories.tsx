import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "@/atoms/input";
import { FormField, describedBy } from "@/molecules/form-field";

const meta = {
  title: "Molecules/FormField",
  component: FormField,
  args: { id: "story-field", label: "Email", children: null },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHint: Story = {
  render: () => (
    <FormField id="story-hint" label="Email" hint="We never share it.">
      <Input
        id="story-hint"
        type="email"
        aria-describedby={describedBy("story-hint", { hint: true })}
      />
    </FormField>
  ),
};

export const WithError: Story = {
  render: () => (
    <FormField
      id="story-error"
      label="Email"
      hint="We never share it."
      error="Enter a valid email."
    >
      <Input
        id="story-error"
        aria-invalid
        aria-describedby={describedBy("story-error", {
          hint: true,
          error: true,
        })}
      />
    </FormField>
  ),
};
