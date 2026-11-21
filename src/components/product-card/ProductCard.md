# ProductCard

**Purpose:** Shows one product in a grid or list: its picture on a soft square, the brand, the name and the price.

## When to use

- Product listings, search results, "you may also like" rows.

## When not to use

- **Showing a person:** use Avatar.
- **A product page's main image and details:** the card is a summary; build the full layout on the page.
- **Content that needs actions on the card itself** (add to cart, favourite): the card has no slots for buttons. TODO: decide whether to add an action slot.

## Props and variants

ProductCard takes data props, not children.

| Prop          | Default       | What it does                                                               |
| ------------- | ------------- | -------------------------------------------------------------------------- |
| `image`       | —             | Image URL. Required.                                                       |
| `imageAlt`    | `productName` | Alt text. Pass a description if the picture shows more than the name says. |
| `productName` | —             | Required. Rendered as an `<h3>`.                                           |
| `brandName`   | —             | Required. Shown above the name.                                            |
| `price`       | —             | Required. A number, formatted for you.                                     |
| `currency`    | `THB`         | ISO currency code for the price.                                           |
| `size`        | `default`     | `default` or `sm` (see below).                                             |

### `size` (default: `default`)

| Size      | Spacing (gap and image padding) | Name          | Price |
| --------- | ------------------------------- | ------------- | ----- |
| `default` | 16px                            | 18px semibold | 16px  |
| `sm`      | 12px                            | 16px semibold | 14px  |

The card fills the width of its container; the image area is always square.

### Things to know

- **Not clickable by itself.** To link to the product page, wrap the card in a link.
- **Price locale is fixed to Thai (`th-TH`) formatting**, whatever the currency. TODO: decide whether to add a `locale` prop.
- **The name is always an `<h3>`.** TODO: make the heading level configurable so it fits the page outline.
- **Server-compatible:** it has no client code, so it can render in React Server Components.
- It uses a plain `<img>`, not `next/image`; images are not resized or lazy-loaded for you.

## Tokens used

| Token                | Where it's used                        |
| -------------------- | -------------------------------------- |
| `--product-surface`  | Square background behind the image     |
| `--foreground`       | Name and price text                    |
| `--muted-foreground` | Brand text                             |
| `--font-heading`     | Name font (Poppins by default)         |
| `--radius`           | Image area corners (2.6 ×, about 36px) |

The image is fitted inside the square without cropping (`object-contain`), so product shots with transparent or plain backgrounds look best.

## Example

```tsx
<a href="/products/linen-shirt">
  <ProductCard
    image="/products/linen-shirt.png"
    productName="Linen shirt"
    brandName="Studio Ploy"
    price={1290}
  />
</a>
```
