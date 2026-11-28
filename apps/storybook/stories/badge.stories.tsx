import { Alert02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, type BadgeVariant } from "@tarnpcp/lab-ds";
import { expect, within } from "storybook/test";

// Keep in sync with BadgeVariant in packages/ui/src/components/badge/badge.tsx.
const variants = [
  "default",
  "secondary",
  "destructive",
  "success",
  "outline",
  "ghost",
  "link",
] as const satisfies readonly BadgeVariant[];

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Badge", variant: "default" },
  argTypes: {
    variant: { control: "select", options: variants, table: { category: "Appearance" } },
    "aria-invalid": { control: "boolean", table: { category: "State" } },
    className: { control: "text" },
    children: { control: "text" },
    render: { control: false },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

export const Variants: Story = {
  parameters: { controls: { include: [] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

/** `data-icon="inline-start" | "inline-end"` on the icon tightens the padding on that side. */
export const WithIcon: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="success">
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} data-icon="inline-start" />
        Paid
      </Badge>
      <Badge {...args} variant="destructive">
        Overdue
        <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} data-icon="inline-end" />
      </Badge>
    </div>
  ),
};

/** `render={<a />}` makes it a link. Hover a linked badge to see its hover color. */
export const AsLink: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant} render={<a href="#badge" />}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const links = within(canvasElement).getAllByRole("link");
    await expect(links).toHaveLength(variants.length);
  },
};

// ---------- States ----------

export const Invalid: Story = {
  args: { "aria-invalid": true, variant: "outline" },
};

export const StatusExamples: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="secondary">Draft</Badge>
      <Badge>New</Badge>
      <Badge variant="success">Shipped</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="outline">Design</Badge>
      <Badge variant="secondary">3</Badge>
    </div>
  ),
};

// ---------- Behaviour ----------

export const DataAttributes: Story = {
  args: { variant: "success" },
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText("Badge");
    await expect(badge.tagName).toBe("SPAN");
    await expect(badge).toHaveAttribute("data-slot", "badge");
    await expect(badge).toHaveAttribute("data-variant", "success");
  },
};
