import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label, Switch, type SwitchSize } from "@tarnpcp/lab-ds";
import { expect, fn, userEvent, within } from "storybook/test";

// Keep in sync with SwitchSize in packages/ui/src/components/switch/switch.tsx.
const sizes = ["sm", "default"] as const satisfies readonly SwitchSize[];

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    size: "default",
    defaultChecked: false,
    disabled: false,
    "aria-invalid": false,
    onCheckedChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: sizes, table: { category: "Appearance" } },
    defaultChecked: { control: "boolean", table: { category: "State" } },
    disabled: { control: "boolean", table: { category: "State" } },
    "aria-invalid": { control: "boolean", table: { category: "State" } },
    checked: { control: false },
    className: { control: "text" },
    render: { control: false },
    inputRef: { control: false },
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch id="airplane" {...args} />
      <Label htmlFor="airplane">Airplane mode</Label>
    </div>
  ),
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Switch with a Label. Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

export const Sizes: Story = {
  parameters: { controls: { include: ["defaultChecked", "disabled"] } },
  render: (args) => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          <Switch id={`switch-${size}`} {...args} size={size} />
          <Label htmlFor={`switch-${size}`}>{size}</Label>
        </div>
      ))}
    </div>
  ),
};

// ---------- States ----------

export const Checked: Story = { args: { defaultChecked: true } };

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const sw = within(canvasElement).getByRole("switch");
    await userEvent.click(sw, { pointerEventsCheck: 0 });
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };

export const Invalid: Story = { args: { "aria-invalid": true } };

// ---------- Behaviour ----------

export const ToggleByClick: Story = {
  play: async ({ args, canvasElement }) => {
    const sw = within(canvasElement).getByRole("switch");
    await userEvent.click(sw);
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
  },
};

export const KeyboardToggle: Story = {
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getByRole("switch");
    await userEvent.tab();
    await expect(sw).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(sw).toHaveAttribute("aria-checked", "true");
  },
};

/** Takes effect immediately: flipping the switch changes the preview right away. */
export const Controlled: Story = {
  parameters: { controls: { include: ["size"] } },
  render: function Render(args) {
    const [dark, setDark] = React.useState(false);
    return (
      <div className="grid gap-4">
        <div className="flex items-center gap-2">
          <Switch id="dark-mode" size={args.size} checked={dark} onCheckedChange={setDark} />
          <Label htmlFor="dark-mode">Dark preview</Label>
        </div>
        <div
          className={
            dark
              ? "rounded-2xl bg-foreground p-4 text-sm text-background"
              : "rounded-2xl bg-muted p-4 text-sm text-foreground"
          }
        >
          Preview is {dark ? "dark" : "light"}.
        </div>
      </div>
    );
  },
};
