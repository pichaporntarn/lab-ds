import type { ProductCardProps } from "@your-scope/lab-ds";

type ProductFixture = Pick<
  ProductCardProps,
  "image" | "imageAlt" | "productName" | "brandName" | "price" | "currency"
>;

// Local SVG product shots so stories don't depend on the network.
const paths = {
  shirt: "M22 10 L32 16 L42 10 L54 18 L48 28 L44 26 L44 54 L20 54 L20 26 L16 28 L10 18 Z",
  mug: "M16 18 H42 V48 Q42 54 36 54 H22 Q16 54 16 48 Z M42 24 H48 Q54 24 54 32 Q54 40 48 40 H42 V35 H47 Q49 35 49 32 Q49 29 47 29 H42 Z",
  bag: "M14 24 H50 L46 56 H18 Z M24 24 V18 Q24 10 32 10 Q40 10 40 18 V24 H36 V18 Q36 14 32 14 Q28 14 28 18 V24 Z",
};

export const shot = (color: string, shape: keyof typeof paths) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="${paths[shape]}" fill="${color}" fill-rule="evenodd"/></svg>`,
  )}`;

// A 20:1 banner-shaped product shot (a bench photographed side-on, a rug, a shelf).
const panorama = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 20"><rect x="4" y="2" width="392" height="10" rx="3" fill="${color}"/><rect x="20" y="12" width="6" height="8" fill="${color}"/><rect x="374" y="12" width="6" height="8" fill="${color}"/></svg>`,
  )}`;

/** Demo data: short names, round prices, every field filled in. */
export const demoProducts: ProductFixture[] = [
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

/**
 * Worst case: realistic marketplace data, one failure per card so the first
 * row on screen shows as many as possible. ProductCard sets no length limits.
 */
export const worstCaseProducts: ProductFixture[] = [
  {
    // Marketplace-style SEO title: long, wraps to many lines.
    image: shot("#c2410c", "shirt"),
    productName:
      "Oversized Washed Linen Button-Down Shirt with Mandarin Collar and Mother-of-Pearl Buttons (Limited Edition)",
    brandName: "Studio Ploy",
    price: 1290,
  },
  {
    // Thai has no spaces between words; shop handles have no spaces at all.
    image: shot("#0f766e", "mug"),
    productName: "แก้วมัคเซรามิกเคลือบด้านทำมือสีเขียวหยกพร้อมจานรอง",
    brandName: "baanclay_official_store_bangkok",
    price: 12345678.9,
  },
  {
    // One-letter brand, three-letter name, and an image URL that 404s.
    image: "/products/q-tee-front-404.png",
    productName: "Tee",
    brandName: "Q",
    price: 0,
  },
  {
    // Brand missing from the API (empty string), stacked Thai vowels and tone marks.
    image: shot("#4338ca", "bag"),
    productName: "กระเป๋าผ้าไหมทอมือ ลายน้ำไหล",
    brandName: "",
    price: 0.1 + 0.2,
    currency: "USD",
  },
  {
    // Price parsed from a formatted string ("1,290") becomes NaN; characters that need escaping.
    image: shot("#111111", "bag"),
    productName: 'Tote & Pouch Set <Black> &amp; "Night" edition',
    brandName: "Kan & Co.",
    price: Number("1,290"),
  },
  {
    // A 20:1 product shot, and a dark product for dark mode.
    image: panorama("#1c1917"),
    productName: "Teak bench",
    brandName: "Kan & Co.",
    price: 18900,
    currency: "EUR",
  },
];

export const datasets = {
  demo: demoProducts,
  worst: worstCaseProducts,
  one: demoProducts.slice(0, 1),
} as const;

export type Dataset = keyof typeof datasets;
