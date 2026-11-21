import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProductCard, type ProductCardSize } from "@your-scope/lab-ds";
import { expect, within } from "storybook/test";

// Keep in sync with ProductCardSize in src/components/product-card/product-card.tsx.
const sizes = ["default", "sm"] as const satisfies readonly ProductCardSize[];

// Local SVG product shots so stories don't depend on the network.
const shot = (color: string, shape: "shirt" | "mug" | "bag") => {
  const paths = {
    shirt: "M22 10 L32 16 L42 10 L54 18 L48 28 L44 26 L44 54 L20 54 L20 26 L16 28 L10 18 Z",
    mug: "M16 18 H42 V48 Q42 54 36 54 H22 Q16 54 16 48 Z M42 24 H48 Q54 24 54 32 Q54 40 48 40 H42 V35 H47 Q49 35 49 32 Q49 29 47 29 H42 Z",
    bag: "M14 24 H50 L46 56 H18 Z M24 24 V18 Q24 10 32 10 Q40 10 40 18 V24 H36 V18 Q36 14 32 14 Q28 14 28 18 V24 Z",
  };
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="${paths[shape]}" fill="${color}" fill-rule="evenodd"/></svg>`,
  )}`;
};

const products = [
  {
    image: shot("#c2410c", "shirt"),
    productName: "Linen shirt",
    brandName: "Studio Ploy",
    price: 1290,
  },
  {
    image: shot("#0f766e", "mug"),
    productName: "Stoneware mug",
    brandName: "Baan Clay",
    price: 450,
  },
  { image: shot("#4338ca", "bag"), productName: "Canvas tote", brandName: "Kan & Co.", price: 890 },
];

const meta = {
  title: "Components/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  args: { ...products[0], currency: "THB", size: "default" },
  argTypes: {
    size: { control: "inline-radio", options: sizes, table: { category: "Appearance" } },
    currency: { control: "select", options: ["THB", "USD", "EUR", "JPY"] },
    price: { control: "number" },
    productName: { control: "text" },
    brandName: { control: "text" },
    imageAlt: { control: "text" },
    image: { control: "text" },
    className: { control: "text" },
  },
  render: (args) => (
    <div className="w-64">
      <ProductCard {...args} />
    </div>
  ),
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

export const Sizes: Story = {
  parameters: { controls: { include: [] } },
  render: (args) => (
    <div className="flex items-start gap-6">
      {sizes.map((size) => (
        <div key={size} className={size === "sm" ? "w-48" : "w-64"}>
          <ProductCard {...args} size={size} />
        </div>
      ))}
    </div>
  ),
};

/** The price is always formatted with Thai (`th-TH`) conventions, whatever the currency. */
export const Currencies: Story = {
  parameters: { controls: { include: [] } },
  render: (args) => (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {["THB", "USD", "EUR", "JPY"].map((currency) => (
        <ProductCard key={currency} {...args} currency={currency} size="sm" />
      ))}
    </div>
  ),
};

/** A responsive product grid. */
export const Grid: Story = {
  parameters: { controls: { include: ["size"] } },
  render: (args) => (
    <div className="grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.productName} {...p} size={args.size} />
      ))}
    </div>
  ),
};

/** Not clickable by itself: wrap it in a link to make the whole card go to the product page. */
export const AsLink: Story = {
  render: (args) => (
    <a
      href="#product"
      className="block w-64 rounded-4xl outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      <ProductCard {...args} />
    </a>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("link", { name: /Linen shirt/ })).toBeVisible();
  },
};

// ---------- Behaviour ----------

export const Content: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 3, name: "Linen shirt" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Linen shirt" })).toBeVisible();
    await expect(canvas.getByText("Studio Ploy")).toBeVisible();
    await expect(canvas.getByText(/1,290/)).toBeVisible();
  },
};

export const CustomAlt: Story = {
  args: { imageAlt: "Rust-colored linen shirt, short sleeves" },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("img", { name: "Rust-colored linen shirt, short sleeves" }),
    ).toBeVisible();
  },
};
