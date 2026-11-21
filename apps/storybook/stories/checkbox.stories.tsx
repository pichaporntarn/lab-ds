import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Label } from "@your-scope/lab-ds";
import { expect, fn, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    defaultChecked: false,
    disabled: false,
    required: false,
    "aria-invalid": false,
    onCheckedChange: fn(),
  },
  argTypes: {
    defaultChecked: { control: "boolean", table: { category: "State" } },
    disabled: { control: "boolean", table: { category: "State" } },
    required: { control: "boolean", table: { category: "State" } },
    "aria-invalid": { control: "boolean", table: { category: "State" } },
    checked: { control: false },
    indeterminate: { control: false },
    className: { control: "text" },
    render: { control: false },
    inputRef: { control: false },
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" {...args} />
      <Label htmlFor="terms">I accept the terms</Label>
    </div>
  ),
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Checkbox with a Label. Click the box or the label. */
export const Playground: Story = {};

// ---------- States ----------

export const Checked: Story = { args: { defaultChecked: true } };

/** The Label right after a disabled checkbox dims too. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    await userEvent.click(checkbox, { pointerEventsCheck: 0 });
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
  },
};

export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };

export const Invalid: Story = { args: { "aria-invalid": true } };

/** Every combination of checked, disabled and invalid. */
export const StateMatrix: Story = {
  parameters: { controls: { include: [] } },
  render: () => {
    const states = [
      { label: "rest", props: {} },
      { label: "disabled", props: { disabled: true } },
      { label: "aria-invalid", props: { "aria-invalid": true } },
    ];
    return (
      <table className="border-separate border-spacing-4 text-left text-xs text-muted-foreground">
        <thead>
          <tr>
            <th />
            {states.map((s) => (
              <th key={s.label} className="font-medium">
                {s.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[false, true].map((checked) => (
            <tr key={String(checked)}>
              <th className="font-medium">{checked ? "checked" : "unchecked"}</th>
              {states.map((s) => (
                <td key={s.label}>
                  <Checkbox
                    aria-label={`${checked ? "checked" : "unchecked"} ${s.label}`}
                    defaultChecked={checked}
                    {...s.props}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  },
};

// ---------- Behaviour ----------

export const ToggleByClick: Story = {
  play: async ({ args, canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
  },
};

export const ToggleByLabel: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("I accept the terms"));
    await expect(canvas.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
  },
};

export const KeyboardToggle: Story = {
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
  },
};

/** Picking several options from a list, with a live summary. */
export const MultipleOptions: Story = {
  parameters: { controls: { include: [] } },
  render: function Render() {
    const options = ["Comments", "Mentions", "Weekly summary"];
    const [picked, setPicked] = React.useState<string[]>(["Mentions"]);
    return (
      <fieldset className="grid gap-3">
        <legend className="mb-3 text-sm font-medium">Email me about</legend>
        {options.map((option) => {
          const id = `notify-${option.toLowerCase().replace(/\s/g, "-")}`;
          return (
            <div key={option} className="flex items-center gap-2">
              <Checkbox
                id={id}
                checked={picked.includes(option)}
                onCheckedChange={(checked) =>
                  setPicked((p) => (checked ? [...p, option] : p.filter((o) => o !== option)))
                }
              />
              <Label htmlFor={id}>{option}</Label>
            </div>
          );
        })}
        <p className="text-sm text-muted-foreground">Selected: {picked.join(", ") || "none"}</p>
      </fieldset>
    );
  },
};
