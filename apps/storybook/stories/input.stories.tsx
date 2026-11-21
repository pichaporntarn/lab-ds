import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input, Label } from "@your-scope/lab-ds";
import { expect, fn, userEvent, within } from "storybook/test";

const types = ["text", "email", "password", "number", "search", "tel", "url", "file"] as const;

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    type: "text",
    placeholder: "Type here…",
    disabled: false,
    "aria-invalid": false,
    onChange: fn(),
  },
  argTypes: {
    type: { control: "select", options: types, table: { category: "Appearance" } },
    placeholder: { control: "text" },
    disabled: { control: "boolean", table: { category: "State" } },
    "aria-invalid": { control: "boolean", table: { category: "State" } },
    className: { control: "text" },
  },
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="input">Label</Label>
      <Input id="input" {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Input with a Label. Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

export const Types: Story = {
  parameters: { controls: { include: ["disabled"] } },
  render: (args) => (
    <div className="grid max-w-sm gap-4">
      {types.map((type) => (
        <div key={type} className="grid gap-2">
          <Label htmlFor={`input-${type}`}>{type}</Label>
          <Input
            id={`input-${type}`}
            disabled={args.disabled}
            type={type}
            placeholder={type === "file" ? undefined : `A ${type} value`}
          />
        </div>
      ))}
    </div>
  ),
};

/** Consumer classes are merged after `.ui-input`, for example to set a width. */
export const CustomWidth: Story = { args: { className: "w-40" } };

// ---------- States ----------

export const WithValue: Story = { args: { defaultValue: "Ploy Srisuk" } };

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Can't edit this" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("textbox")).toBeDisabled();
  },
};

/** Set `aria-invalid` and show the error as text, linked with `aria-describedby`. */
export const Invalid: Story = {
  args: { type: "email", defaultValue: "ploy@", "aria-invalid": true },
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" aria-describedby="email-error" {...args} />
      <p id="email-error" className="text-sm text-destructive">
        Enter a full email address, like name@example.com.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription(/full email address/);
  },
};

// ---------- Behaviour ----------

export const Typing: Story = {
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByLabelText("Label");
    await userEvent.type(input, "Hello");
    await expect(input).toHaveValue("Hello");
    await expect(args.onChange).toHaveBeenCalledTimes(5);
  },
};

export const KeyboardFocus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await expect(within(canvasElement).getByRole("textbox")).toHaveFocus();
  },
};
