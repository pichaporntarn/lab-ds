import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProductCard, type ProductCardSize } from "@tarnpcp/lab-ds";
import { useArgs } from "storybook/preview-api";
import { expect, within } from "storybook/test";

import { datasets, demoProducts, type Dataset } from "./fixtures/product-card";

// Keep in sync with ProductCardSize in packages/ui/src/components/product-card/product-card.tsx.
const sizes = ["default", "sm"] as const satisfies readonly ProductCardSize[];

const products = demoProducts;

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

type PlaygroundArgs = React.ComponentProps<typeof ProductCard> & { wrapInLink: boolean };

/**
 * Every prop is wired to a control. `Wrap in link` is story-only (not a ProductCard prop):
 * it puts the card in a link so you can see its hover, press and focus states.
 */
export const Playground: StoryObj<Meta<PlaygroundArgs>> = {
  args: { wrapInLink: false },
  argTypes: {
    wrapInLink: {
      name: "Wrap in link",
      control: "boolean",
      description:
        'Story only: wraps the card in `<a className="outline-none">` to show link states.',
      table: { category: "Story" },
    },
  },
  render: ({ wrapInLink, ...args }) =>
    wrapInLink ? (
      <a href="#product" className="block w-64 outline-none">
        <ProductCard {...args} />
      </a>
    ) : (
      <div className="w-64">
        <ProductCard {...args} />
      </div>
    ),
};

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

/**
 * Not clickable by itself: wrap it in a link to make the whole card go to the product page.
 * Inside a link the image square shows hover, press and keyboard focus; give the link
 * `outline-none` so the browser's own focus outline doesn't double up.
 */
export const AsLink: Story = {
  render: (args) => (
    <a href="#product" className="block w-64 outline-none">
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

// ---------- Stress test (dev only: Storybook is never published) ----------

const datasetLabels: Record<Dataset, string> = {
  demo: "Demo data",
  worst: "Worst case",
  one: "One",
};

type StressArgs = { dataset: Dataset; size: ProductCardSize };

/**
 * The same grid as `Grid`, fed demo or worst-case data from
 * `fixtures/product-card.ts`. The dataset is a story arg, so it stays in the
 * URL (`&args=dataset:worst`) across reloads.
 */
export const StressTest: StoryObj<Meta<StressArgs>> = {
  args: { dataset: "worst", size: "default" },
  argTypes: {
    dataset: { control: "inline-radio", options: Object.keys(datasets) },
    size: { control: "inline-radio", options: sizes },
  },
  parameters: { controls: { include: ["dataset", "size"] } },
  render: function Render({ dataset, size }) {
    const [, updateArgs] = useArgs<StressArgs>();
    return (
      <>
        <div className="grid max-w-3xl grid-cols-2 gap-6 pb-20 md:grid-cols-3">
          {datasets[dataset].map((p, i) => (
            <ProductCard key={i} {...p} size={size} />
          ))}
        </div>
        <div
          role="radiogroup"
          aria-label="Data"
          style={{
            position: "fixed",
            bottom: 16,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 2,
            padding: 3,
            borderRadius: 999,
            background: "#e5e5e5",
            font: "500 12px/1 system-ui, sans-serif",
            zIndex: 50,
          }}
        >
          {(Object.keys(datasets) as Dataset[]).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={dataset === key}
              onClick={() => updateArgs({ dataset: key })}
              style={{
                padding: "7px 12px",
                whiteSpace: "nowrap",
                border: 0,
                borderRadius: 999,
                cursor: "pointer",
                color: "#171717",
                background: dataset === key ? "#fff" : "transparent",
                boxShadow: dataset === key ? "0 1px 2px rgb(0 0 0 / 0.15)" : "none",
              }}
            >
              {datasetLabels[key]}
            </button>
          ))}
        </div>
      </>
    );
  },
};
