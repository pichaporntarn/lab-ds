import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Input, Label, Switch } from "@your-scope/lab-ds";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  args: { children: "Full name" },
  argTypes: {
    children: { control: "text" },
    className: { control: "text" },
    htmlFor: { control: false },
  },
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="name" {...args} />
      <Input id="name" />
    </div>
  ),
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Label above an Input. Clicking it focuses the field. */
export const Playground: Story = {};

// ---------- Usage ----------

export const WithCheckbox: Story = {
  args: { children: "Remember me" },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="remember" />
      <Label htmlFor="remember" {...args} />
    </div>
  ),
};

export const WithSwitch: Story = {
  args: { children: "Email notifications" },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch id="notifications" />
      <Label htmlFor="notifications" {...args} />
    </div>
  ),
};

// ---------- States ----------

/** A Label placed right after a disabled Checkbox or Switch dims automatically. */
export const AfterDisabledControl: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checkbox" disabled />
        <Label htmlFor="disabled-checkbox">Disabled checkbox</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="disabled-switch" disabled />
        <Label htmlFor="disabled-switch">Disabled switch</Label>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText("Disabled checkbox");
    await expect(getComputedStyle(label).opacity).toBe("0.5");
  },
};

// ---------- Behaviour ----------

export const ClickFocusesControl: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("Full name"));
    await expect(canvas.getByRole("textbox")).toHaveFocus();
  },
};
