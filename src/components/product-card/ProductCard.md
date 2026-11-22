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

| Prop          | Default       | What it does                                                                 |
| ------------- | ------------- | ---------------------------------------------------------------------------- |
| `image`       | —             | Image URL. Required.                                                         |
| `imageAlt`    | `productName` | Alt text. Pass a description if the picture shows more than the name says.   |
| `productName` | —             | Required. Rendered as an `<h3>`.                                             |
| `brandName`   | —             | Required. Shown above the name.                                              |
| `price`       | —             | Required. A number, formatted for you. Not shown if it isn't finite (`NaN`). |
| `currency`    | `THB`         | ISO currency code. An invalid code shows as plain text after the number.     |
| `size`        | `default`     | `default` or `sm` (see below).                                               |

### `size` (default: `default`)

| Size      | Spacing (gap and image padding) | Name          | Price |
| --------- | ------------------------------- | ------------- | ----- |
| `default` | 16px                            | 18px semibold | 16px  |
| `sm`      | 12px                            | 16px semibold | 14px  |

The card fills the width of its container; the image area is always square.

### Long and missing content

- **Name:** two lines at most, then an ellipsis. Long words break rather than overflow. The full name is in the `title` attribute.
- **Brand:** one line, then an ellipsis (full text in `title`). The line is kept when `brandName` is empty, so names line up across a grid row.
- **Price:** never truncated or wrapped. In a grid row, prices line up at the bottom of each card.
- **Image that fails to load:** shows the plain surface square instead of a broken-image icon (Chrome and Firefox; Safari hides the alt text but may show its own icon).

### Things to know

- **Not clickable by itself.** To link to the product page, wrap the card in a link (or button) and give it `outline-none`. Inside it, the image square shows the states:
  - **Focus (keyboard):** a 2px `--ring` outline around the image square.
  - **Hover:** the product image grows slightly (devices with a pointer only).
  - **Active (pressed):** the image square shrinks slightly.
  - Hover and press motion is off when the user prefers reduced motion. There is no disabled or out-of-stock state yet. TODO: decide whether to add one.
- **Price locale is fixed to Thai (`th-TH`) formatting**, whatever the currency. TODO: decide whether to add a `locale` prop.
- **The name is always an `<h3>`.** TODO: make the heading level configurable so it fits the page outline.
- **Server-compatible:** it has no client code, so it can render in React Server Components.
- It uses a plain `<img>`, not `next/image`; images are lazy-loaded (`loading="lazy"`) but not resized for you.

## Tokens used

| Token                | Where it's used                              |
| -------------------- | -------------------------------------------- |
| `--product-surface`  | Square background behind the image           |
| `--foreground`       | Name and price text                          |
| `--ring`             | Focus outline when wrapped in a link         |
| `--muted-foreground` | Brand text                                   |
| `--font-heading`     | Name font (Poppins by default)               |
| `--font-thai`        | Thai text in every slot (IBM Plex Sans Thai) |
| `--radius`           | Image area corners (2.6 ×, about 36px)       |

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
