// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=28-420
// source=packages/ui/src/components/product-card/product-card.tsx
// component=ProductCard
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { default: "default", sm: "sm" });
const brandName = instance.getString("Brand");
const productName = instance.getString("Product name");
// Figma shows the formatted price ("฿1,290.00"); the prop takes a number in THB.
const price = parseFloat(instance.getString("Price").replace(/[^\d.]/g, "")) || 0;
// The "Image" swap holds sample product shots only; real apps pass their own src.

export default {
  example: figma.code`<ProductCard
  image="/product.png"
  productName="${productName}"
  brandName="${brandName}"
  price={${String(price)}}${
    size !== "default"
      ? `
  size="${size}"`
      : ""
  }
/>`,
  imports: ['import { ProductCard } from "@tarnpcp/lab-ds"'],
  id: "product-card",
  metadata: { nestable: true },
};
