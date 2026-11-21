import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@your-scope/lab-ds";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

const gettingStarted = [
  { href: "#install", title: "Installation", description: "Add the package to a Next.js app." },
  { href: "#theming", title: "Theming", description: "Override tokens to match your brand." },
  { href: "#fonts", title: "Fonts", description: "Load Inter and Poppins with next/font." },
];

const components = [
  { href: "#button", title: "Button", description: "Triggers an action." },
  { href: "#dialog", title: "Dialog", description: "A window over the page." },
  { href: "#select", title: "Select", description: "Pick one value from a list." },
  { href: "#switch", title: "Switch", description: "Turn a setting on or off." },
];

function ListLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <li>
      <NavigationMenuLink href={href} className="flex-col items-start gap-1">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">{description}</span>
      </NavigationMenuLink>
    </li>
  );
}

type NavigationMenuStoryArgs = {
  align?: "start" | "center" | "end";
  disabled?: boolean;
  activeHref?: "none" | "#docs" | "#blog";
};

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  subcomponents: {
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
  },
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="min-h-80">
        <Story />
      </div>
    ),
  ],
  args: { align: "start", disabled: false, activeHref: "none" },
  argTypes: {
    align: {
      control: "inline-radio",
      options: ["start", "center", "end"],
      description: "NavigationMenu: how the panel lines up with the open trigger.",
      table: { category: "Appearance", defaultValue: { summary: "start" } },
    },
    disabled: {
      control: "boolean",
      description: "NavigationMenuTrigger: the Components trigger can't be opened.",
      table: { category: "State" },
    },
    activeHref: {
      control: "inline-radio",
      options: ["none", "#docs", "#blog"],
      description: "NavigationMenuLink: which top-level link is the current page (`active`).",
      table: { category: "State" },
    },
  },
  render: ({ align, disabled, activeHref }) => (
    <NavigationMenu align={align} aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1">
              {gettingStarted.map((item) => (
                <ListLink key={item.href} {...item} />
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled={disabled}>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[30rem] grid-cols-2 gap-1">
              {components.map((item) => (
                <ListLink key={item.href} {...item} />
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#docs"
            className="ui-navigation-menu-trigger"
            active={activeHref === "#docs"}
          >
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#blog"
            className="ui-navigation-menu-trigger"
            active={activeHref === "#blog"}
          >
            Blog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
} satisfies Meta<NavigationMenuStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover or click a trigger to open its panel. Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

/** The panel lines up with the trigger's start, centre or end. */
export const AlignCenter: Story = { args: { align: "center" } };

/** Top-level links only, styled like triggers with `className="ui-navigation-menu-trigger"`. */
export const LinksOnly: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {["Home", "Shop", "About", "Contact"].map((label, i) => (
          <NavigationMenuItem key={label}>
            <NavigationMenuLink
              href={`#${label.toLowerCase()}`}
              className="ui-navigation-menu-trigger"
              active={i === 0}
            >
              {label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  ),
};

// ---------- States ----------

/** The current page's link has a muted fill and `aria-current="page"`. */
export const ActiveLink: Story = {
  args: { activeHref: "#docs" },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Docs" });
    await expect(link).toHaveAttribute("aria-current", "page");
  },
};

export const DisabledTrigger: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    // Base UI keeps a disabled trigger focusable, so it uses aria-disabled, not the disabled attribute.
    const trigger = within(canvasElement).getByRole("button", { name: "Components" });
    await expect(trigger).toHaveAttribute("aria-disabled", "true");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

// ---------- Behaviour ----------

/** Clicking a trigger opens its panel and flips the chevron. */
export const OpenPanel: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Getting started" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const link = await screen.findByRole("link", { name: /Installation/ });
    // The panel fades in, so wait for the animation to finish.
    await waitFor(() => expect(link).toBeVisible());
  },
};
