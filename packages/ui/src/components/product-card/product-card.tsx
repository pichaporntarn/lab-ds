import * as React from "react";
import { cn } from "../../lib/utils";

type ProductCardSize = "default" | "sm";

type ProductCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  image: string;
  imageAlt?: string;
  productName: string;
  brandName: string;
  price: number;
  currency?: string;
  size?: ProductCardSize;
};

/** Returns null for a price that isn't a finite number (e.g. NaN from parsing "1,290"). */
function formatPrice(price: number, currency: string) {
  if (!Number.isFinite(price)) return null;
  try {
    return new Intl.NumberFormat("th-TH", { style: "currency", currency }).format(price);
  } catch {
    // Not an ISO 4217 code ("Baht", ""): show the number and whatever code we got, never crash.
    const amount = new Intl.NumberFormat("th-TH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
    return [amount, currency].filter(Boolean).join(" ");
  }
}

function ProductCard({
  className,
  image,
  imageAlt,
  productName,
  brandName,
  price,
  currency = "THB",
  size = "default",
  ...props
}: ProductCardProps) {
  const formattedPrice = formatPrice(price, currency);
  return (
    <div
      data-slot="product-card"
      data-size={size}
      data-currency={currency}
      className={cn("ui-product-card", className)}
      {...props}
    >
      <div data-slot="product-card-media" className="ui-product-card-media">
        <img
          src={image}
          alt={imageAlt ?? productName}
          loading="lazy"
          decoding="async"
          className="ui-product-card-image"
        />
      </div>
      <div data-slot="product-card-body" className="ui-product-card-body">
        {/* Rendered even when empty so names line up across a grid row. */}
        <span
          data-slot="product-card-brand"
          title={brandName || undefined}
          className="ui-product-card-brand"
        >
          {brandName}
        </span>
        <h3 data-slot="product-card-name" title={productName} className="ui-product-card-name">
          {productName}
        </h3>
        {formattedPrice !== null && (
          <span data-slot="product-card-price" className="ui-product-card-price">
            {formattedPrice}
          </span>
        )}
      </div>
    </div>
  );
}

export { ProductCard };
export type { ProductCardProps, ProductCardSize };
