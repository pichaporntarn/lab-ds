import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@your-scope/lab-ds";
import { expect, fn, screen, userEvent, within } from "storybook/test";

const fruits = {
  apple: "Apple",
  banana: "Banana",
  mango: "Mango",
  mangosteen: "Mangosteen",
  durian: "Durian",
};

// Select (root) props plus the trigger size, placeholder and popup alignment, so they get controls.
type SelectStoryArgs = {
  disabled?: boolean;
  required?: boolean;
  onValueChange?: (value: unknown) => void;
  size?: "sm" | "default";
  placeholder?: string;
  alignItemWithTrigger?: boolean;
  "aria-invalid"?: boolean;
};

const meta = {
  title: "Components/Select",
  component: Select,
  subcomponents: {
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup,
    SelectLabel,
    SelectItem,
    SelectSeparator,
  },
  tags: ["autodocs"],
  args: {
    disabled: false,
    required: false,
    size: "default",
    placeholder: "Choose a fruit",
    alignItemWithTrigger: true,
    "aria-invalid": false,
    onValueChange: fn(),
  },
  argTypes: {
    disabled: { control: "boolean", table: { category: "State" } },
    required: { control: "boolean", table: { category: "State" } },
    "aria-invalid": {
      control: "boolean",
      description: "SelectTrigger: red border and ring.",
      table: { category: "State" },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "default"],
      description: "SelectTrigger: 32px (`sm`) or 36px (`default`) tall.",
      table: { category: "Appearance", defaultValue: { summary: "default" } },
    },
    placeholder: {
      control: "text",
      description: "SelectValue: text shown while nothing is selected.",
      table: { category: "Appearance" },
    },
    alignItemWithTrigger: {
      control: "boolean",
      description:
        "SelectContent: open over the trigger with the selected item lined up on it (`true`), or below it (`false`).",
      table: { category: "Behaviour", defaultValue: { summary: "true" } },
    },
  },
  render: ({ size, placeholder, alignItemWithTrigger, "aria-invalid": invalid, ...args }) => (
    <div className="grid gap-2">
      <Label htmlFor="fruit">Fruit</Label>
      <Select items={fruits} {...args}>
        <SelectTrigger id="fruit" size={size} aria-invalid={invalid} className="w-48">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={alignItemWithTrigger}>
          {Object.entries(fruits).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<SelectStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click the trigger and pick a fruit. Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

export const Sizes: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="flex items-center gap-4">
      {(["sm", "default"] as const).map((size) => (
        <Select key={size} items={fruits} defaultValue="mango">
          <SelectTrigger size={size} aria-label={`Fruit (${size})`} className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(fruits).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
    </div>
  ),
};

/** Groups with headings, separated by a line. One item is disabled. */
export const GroupsAndDisabledItem: Story = {
  parameters: { controls: { include: ["alignItemWithTrigger"] } },
  render: ({ alignItemWithTrigger }) => {
    const items = {
      apple: "Apple",
      banana: "Banana",
      carrot: "Carrot",
      broccoli: "Broccoli",
      kale: "Kale (out of stock)",
    };
    return (
      <Select items={items}>
        <SelectTrigger aria-label="Produce" className="w-56">
          <SelectValue placeholder="Choose produce" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={alignItemWithTrigger}>
          <SelectGroup>
            <SelectLabel>Fruit</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetables</SelectLabel>
            <SelectItem value="carrot">Carrot</SelectItem>
            <SelectItem value="broccoli">Broccoli</SelectItem>
            <SelectItem value="kale" disabled>
              Kale (out of stock)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    );
  },
};

/** A list taller than the screen allows scrolls, with arrows at the top and bottom. */
export const LongList: Story = {
  parameters: { controls: { include: ["alignItemWithTrigger"] } },
  render: ({ alignItemWithTrigger }) => {
    const provinces = [
      "Bangkok",
      "Chiang Mai",
      "Chiang Rai",
      "Chon Buri",
      "Kanchanaburi",
      "Khon Kaen",
      "Krabi",
      "Lampang",
      "Nakhon Ratchasima",
      "Nan",
      "Nonthaburi",
      "Pathum Thani",
      "Phetchaburi",
      "Phuket",
      "Prachuap Khiri Khan",
      "Rayong",
      "Songkhla",
      "Surat Thani",
      "Trat",
      "Udon Thani",
    ];
    return (
      <Select defaultValue="Phuket">
        <SelectTrigger aria-label="Province" className="w-56">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={alignItemWithTrigger} className="max-h-64">
          {provinces.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  },
};

// ---------- States ----------

export const WithValue: Story = {
  render: (args) => (
    <Select items={fruits} defaultValue="mangosteen" onValueChange={args.onValueChange}>
      <SelectTrigger aria-label="Fruit" className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(fruits).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("combobox")).toHaveTextContent("Mangosteen");
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Invalid: Story = {
  args: { "aria-invalid": true },
};

// ---------- Behaviour ----------

export const PickAnItem: Story = {
  args: { alignItemWithTrigger: false },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox");
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Durian" }));
    await expect(args.onValueChange).toHaveBeenCalledWith("durian", expect.anything());
    await expect(trigger).toHaveTextContent("Durian");
  },
};

/** The value is held outside the Select and shown below it. */
export const Controlled: Story = {
  parameters: { controls: { include: [] } },
  render: function Render() {
    const [value, setValue] = React.useState<string | null>("banana");
    return (
      <div className="grid gap-3">
        <Select items={fruits} value={value} onValueChange={(v) => setValue(v as string | null)}>
          <SelectTrigger aria-label="Fruit" className="w-48">
            <SelectValue placeholder="Choose a fruit" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(fruits).map(([v, label]) => (
              <SelectItem key={v} value={v}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">
          value: <code>{JSON.stringify(value)}</code>
        </p>
      </div>
    );
  },
};
