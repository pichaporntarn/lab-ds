import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarSize,
} from "@tarnpcp/lab-ds";
import { expect, within } from "storybook/test";

// Keep in sync with AvatarSize in packages/ui/src/components/avatar/avatar.tsx.
const sizes = ["sm", "default", "lg"] as const satisfies readonly AvatarSize[];

// Local SVG portraits so stories don't depend on the network.
const portrait = (bg: string, fg: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><circle cx="32" cy="25" r="12" fill="${fg}"/><rect x="12" y="42" width="40" height="30" rx="20" fill="${fg}"/></svg>`,
  )}`;
const people = [
  { name: "Ploy", src: portrait("#fde68a", "#b45309") },
  { name: "Kan", src: portrait("#bfdbfe", "#1d4ed8") },
  { name: "Nok", src: portrait("#bbf7d0", "#15803d") },
  { name: "Tee", src: portrait("#fbcfe8", "#be185d") },
] as const;

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  subcomponents: { AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount },
  tags: ["autodocs"],
  args: { size: "default" },
  argTypes: {
    size: { control: "inline-radio", options: sizes, table: { category: "Appearance" } },
    className: { control: "text" },
    children: { control: false },
    render: { control: false },
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={people[0].src} alt={people[0].name} />
      <AvatarFallback>P</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Image plus fallback. Change the size from the controls. */
export const Playground: Story = {};

// ---------- Props ----------

export const Sizes: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Avatar key={size} size={size}>
          <AvatarImage src={people[1].src} alt={`Kan (${size})`} />
          <AvatarFallback>K</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

/** No image, or an image that fails to load: AvatarFallback shows initials. */
export const Fallback: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Avatar {...args}>
        <AvatarFallback>PS</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarImage src="/does-not-exist.png" alt="Broken image" />
        <AvatarFallback>BI</AvatarFallback>
      </Avatar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("BI")).toBeVisible();
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};

/** A status dot. Icons inside it show at `default` and `lg`, and are hidden at `sm`. */
export const WithBadge: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Avatar key={size} size={size}>
          <AvatarImage src={people[2].src} alt={`Nok (${size})`} />
          <AvatarFallback>N</AvatarFallback>
          <AvatarBadge>
            <HugeiconsIcon icon={Tick02Icon} strokeWidth={3} />
          </AvatarBadge>
        </Avatar>
      ))}
    </div>
  ),
};

/** Overlapping row. AvatarGroupCount matches the size of the avatars in the group. */
export const Group: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <AvatarGroup key={size}>
          {people.slice(0, 3).map((p) => (
            <Avatar key={p.name} {...args} size={size}>
              <AvatarImage src={p.src} alt={p.name} />
              <AvatarFallback>{p.name[0]}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      ))}
    </div>
  ),
};

// ---------- Behaviour ----------

export const DataAttributes: Story = {
  args: { size: "lg" },
  play: async ({ canvasElement }) => {
    const avatar = canvasElement.querySelector('[data-slot="avatar"]');
    await expect(avatar).toHaveAttribute("data-size", "lg");
    await expect(await within(canvasElement).findByRole("img", { name: "Ploy" })).toBeVisible();
  },
};
