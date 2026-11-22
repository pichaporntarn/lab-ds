import * as React from "react";
import {
  Add01Icon,
  Delete02Icon,
  Notification03Icon,
  Search01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  Badge,
  type BadgeVariant,
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  ProductCard,
  Progress,
  ProgressLabel,
  ProgressValue,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@your-scope/lab-ds";
import { expect, within } from "storybook/test";
import { demoProducts } from "../fixtures/product-card";

/*
 * Every lab-ds component composed into one screen (a small shop back office),
 * so spacing, type, colour and states can be checked together rather than one
 * component at a time. Layout utilities here are story-only: they never reach
 * the shipped CSS.
 */

// Local SVG portraits so the page doesn't depend on the network.
const portrait = (bg: string, fg: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><circle cx="32" cy="25" r="12" fill="${fg}"/><rect x="12" y="42" width="40" height="30" rx="20" fill="${fg}"/></svg>`,
  )}`;

const team = [
  { name: "Ploy", src: portrait("#fde68a", "#b45309") },
  { name: "Kan", src: portrait("#bfdbfe", "#1d4ed8") },
  { name: "Nok", src: portrait("#bbf7d0", "#15803d") },
  { name: "Tee", src: portrait("#fbcfe8", "#be185d") },
] as const;

const orders: {
  id: string;
  customer: string;
  total: string;
  status: string;
  variant: BadgeVariant;
}[] = [
  { id: "#1042", customer: "Somchai P.", total: "฿1,290", status: "Paid", variant: "success" },
  { id: "#1041", customer: "Mali K.", total: "฿450", status: "Pending", variant: "secondary" },
  { id: "#1040", customer: "Arthit S.", total: "฿890", status: "Refunded", variant: "outline" },
  { id: "#1039", customer: "Nicha W.", total: "฿2,180", status: "Failed", variant: "destructive" },
];

const categories = {
  apparel: "Apparel",
  home: "Home & kitchen",
  bags: "Bags",
};

function Section({
  title,
  description,
  action,
  children,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`flex flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground ${className ?? ""}`}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="grid gap-1">
          <h2 className="font-heading text-base font-semibold">{title}</h2>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

function AppHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
      <div className="flex items-center gap-6">
        <span className="font-heading text-lg font-semibold">Baan Shop</span>
        <NavigationMenu aria-label="Main">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="#dashboard" className="ui-navigation-menu-trigger" active>
                Dashboard
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Catalog</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-72 gap-1">
                  {[
                    ["#products", "Products", "Add, edit and archive products."],
                    ["#collections", "Collections", "Group products for the storefront."],
                    ["#inventory", "Inventory", "Stock levels across warehouses."],
                  ].map(([href, title, description]) => (
                    <li key={href}>
                      <NavigationMenuLink href={href} className="flex-col items-start gap-1">
                        <span className="font-medium">{title}</span>
                        <span className="text-muted-foreground">{description}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#orders" className="ui-navigation-menu-trigger">
                Orders
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="flex items-center gap-2">
        <Input aria-label="Search" placeholder="Search products…" className="w-56" />
        <Button variant="ghost" size="icon" aria-label="Search">
          <HugeiconsIcon icon={Search01Icon} />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <HugeiconsIcon icon={Notification03Icon} />
        </Button>
        <Avatar>
          <AvatarImage src={team[0].src} alt="Ploy (you)" />
          <AvatarFallback>P</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      </div>
    </header>
  );
}

function ProductsSection() {
  return (
    <Section
      title="Featured products"
      description="ProductCard at both sizes (default, then sm)."
      action={
        <Button size="sm">
          <HugeiconsIcon icon={Add01Icon} data-icon="inline-start" />
          Add product
        </Button>
      }
      className="lg:col-span-2"
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {demoProducts.map((p) => (
          <ProductCard key={p.productName} {...p} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {[...demoProducts, ...demoProducts].map((p, i) => (
          <ProductCard key={`${p.productName}-${i}`} {...p} size="sm" />
        ))}
      </div>
    </Section>
  );
}

function OrdersSection() {
  return (
    <Section title="Recent orders" description="Badge variants as order status.">
      <ul className="divide-y divide-border">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
            <div className="grid">
              <span className="font-medium">{o.customer}</span>
              <span className="text-muted-foreground">
                {o.id} · {o.total}
              </span>
            </div>
            <Badge variant={o.variant}>{o.status}</Badge>
          </li>
        ))}
      </ul>
      <Button variant="link" className="self-start px-0">
        View all orders
      </Button>
    </Section>
  );
}

function ProductFormSection() {
  const uid = React.useId();
  return (
    <Section title="New product" description="Form: Label, Input, Select, Checkbox, Switch.">
      <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-2">
          <Label htmlFor={`${uid}-name`}>Product name</Label>
          <Input id={`${uid}-name`} defaultValue="Linen shirt" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor={`${uid}-price`}>Price (THB)</Label>
            <Input id={`${uid}-price`} type="number" defaultValue={1290} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${uid}-category`}>Category</Label>
            <Select items={categories} defaultValue="apparel">
              <SelectTrigger id={`${uid}-category`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(categories).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${uid}-sku`}>SKU</Label>
          <Input
            id={`${uid}-sku`}
            defaultValue="LS-01"
            aria-invalid
            aria-describedby={`${uid}-sku-error`}
          />
          <p id={`${uid}-sku-error`} className="text-sm text-destructive">
            This SKU is already in use.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id={`${uid}-featured`} defaultChecked />
          <Label htmlFor={`${uid}-featured`}>Feature on the home page</Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id={`${uid}-disabled`} disabled />
          <Label htmlFor={`${uid}-disabled`}>Sell internationally (coming soon)</Label>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor={`${uid}-published`}>Published</Label>
          <Switch id={`${uid}-published`} defaultChecked />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button">
            Save draft
          </Button>
          <Button type="submit">Create product</Button>
        </div>
      </form>
    </Section>
  );
}

function TeamSection() {
  return (
    <Section title="Team" description="Avatar sizes, group and badge.">
      <div className="flex items-center justify-between">
        <AvatarGroup>
          {team.slice(0, 3).map((p) => (
            <Avatar key={p.name}>
              <AvatarImage src={p.src} alt={p.name} />
              <AvatarFallback>{p.name[0]}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
        <Button variant="outline" size="sm">
          Invite
        </Button>
      </div>
      <ul className="grid gap-3">
        {team.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3 text-sm">
            <Avatar size={i === 3 ? "sm" : i === 0 ? "lg" : "default"}>
              {i === 2 ? null : <AvatarImage src={p.src} alt={p.name} />}
              <AvatarFallback>{p.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              {i === 1 ? (
                <AvatarBadge>
                  <HugeiconsIcon icon={Tick02Icon} strokeWidth={3} />
                </AvatarBadge>
              ) : null}
            </Avatar>
            <span className="flex-1 font-medium">{p.name}</span>
            <Badge variant={i === 0 ? "default" : "secondary"}>{i === 0 ? "Owner" : "Staff"}</Badge>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function SettingsSection() {
  const uid = React.useId();
  return (
    <Section title="Store setup" description="Progress, Switch sizes, Dialog.">
      <Progress value={64}>
        <ProgressLabel>Setup complete</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="grid gap-3">
        {(
          [
            { id: "notify", label: "Email me about new orders", checked: true, size: "default" },
            { id: "digest", label: "Weekly sales digest", checked: false, size: "default" },
            { id: "compact", label: "Compact tables", checked: false, size: "sm" },
          ] as const
        ).map((row) => (
          <div key={row.id} className="flex items-center justify-between gap-2">
            <Label htmlFor={`${uid}-${row.id}`}>{row.label}</Label>
            <Switch id={`${uid}-${row.id}`} defaultChecked={row.checked} size={row.size} />
          </div>
        ))}
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor={`${uid}-api`}>API access (Pro plan)</Label>
          <Switch id={`${uid}-api`} disabled />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Edit store name</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit store name</DialogTitle>
              <DialogDescription>Shown in the header and on receipts.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor={`${uid}-store`}>Store name</Label>
              <Input id={`${uid}-store`} defaultValue="Baan Shop" />
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <DialogClose render={<Button />}>Save</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button variant="destructive">
          <HugeiconsIcon icon={Delete02Icon} data-icon="inline-start" />
          Close store
        </Button>
      </div>
    </Section>
  );
}

function ButtonsSection() {
  const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
  const badgeVariants = [
    "default",
    "secondary",
    "success",
    "destructive",
    "outline",
    "ghost",
    "link",
  ] as const;
  return (
    <Section
      title="Actions & labels"
      description="Every Button and Badge variant side by side, plus sizes and disabled."
      className="lg:col-span-3"
    >
      <div className="flex flex-wrap items-center gap-2">
        {variants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(["xs", "sm", "default", "lg"] as const).map((s) => (
          <Button key={s} size={s} variant="outline">
            size {s}
          </Button>
        ))}
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((s) => (
          <Button key={s} size={s} variant="secondary" aria-label={`Add (${s})`}>
            <HugeiconsIcon icon={Add01Icon} />
          </Button>
        ))}
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>
          Disabled
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {badgeVariants.map((v) => (
          <Badge key={v} variant={v}>
            {v}
          </Badge>
        ))}
      </div>
    </Section>
  );
}

function ShopScreen() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <AppHeader />
      <div className="grid gap-1">
        <h1 className="font-heading text-2xl font-semibold">สวัสดี, Ploy</h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening in your store today · ภาพรวมร้านค้าวันนี้
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <ProductsSection />
        <OrdersSection />
        <ProductFormSection />
        <TeamSection />
        <SettingsSection />
        <ButtonsSection />
      </div>
    </div>
  );
}

const meta = {
  title: "Overview/Composition",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Every lab-ds component composed into one back-office screen, for checking the system as a whole. Switch the Theme toolbar to check dark mode, or open the Light & dark story to compare both at once.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** One full screen built only from lab-ds components. Use the Theme toolbar for dark mode. */
export const Screen: Story = {
  render: () => <ShopScreen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation", { name: "Main" })).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 3 }).length).toBeGreaterThan(0);
    await expect(canvas.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
  },
};

/**
 * Light and dark side by side. Dark mode is a `.dark` class on an ancestor, so
 * the right column is wrapped in one. Popups (Select, Dialog, NavigationMenu)
 * portal to `<body>`, so they open in light mode from both columns.
 */
export const LightAndDark: Story = {
  globals: { theme: "light" },
  parameters: { a11y: { test: "off" } },
  render: () => (
    <div className="grid gap-px bg-border xl:grid-cols-2">
      <div className="bg-background p-6 text-foreground">
        <ShopScreen />
      </div>
      <div className="dark bg-background p-6 text-foreground">
        <ShopScreen />
      </div>
    </div>
  ),
};
