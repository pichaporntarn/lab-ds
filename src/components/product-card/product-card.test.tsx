import { render, screen } from "@testing-library/react";

import { ProductCard } from "./product-card";

describe("ProductCard", () => {
  it("renders image, brand, name and a formatted price", () => {
    const { container } = render(
      <ProductCard image="/p.svg" productName="Gift card" brandName="Acme" price={500} />,
    );
    const root = container.querySelector('[data-slot="product-card"]');
    expect(root).toHaveAttribute("data-size", "default");
    expect(root).toHaveAttribute("data-currency", "THB");
    expect(screen.getByRole("img", { name: "Gift card" })).toHaveAttribute("src", "/p.svg");
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Gift card" })).toBeInTheDocument();
    expect(screen.getByText(/500/)).toHaveClass("ui-product-card-price");
  });

  it("uses imageAlt, size and currency", () => {
    const { container } = render(
      <ProductCard
        image="/p.svg"
        imageAlt="Card artwork"
        productName="Gift card"
        brandName="Acme"
        price={10}
        currency="USD"
        size="sm"
      />,
    );
    expect(screen.getByRole("img", { name: "Card artwork" })).toBeInTheDocument();
    const root = container.querySelector('[data-slot="product-card"]');
    expect(root).toHaveAttribute("data-size", "sm");
    expect(root).toHaveAttribute("data-currency", "USD");
  });

  it("puts the full name and brand in title attributes", () => {
    render(<ProductCard image="/p.svg" productName="Gift card" brandName="Acme" price={500} />);
    expect(screen.getByRole("heading", { name: "Gift card" })).toHaveAttribute(
      "title",
      "Gift card",
    );
    expect(screen.getByText("Acme")).toHaveAttribute("title", "Acme");
  });

  it("keeps an empty brand slot so names line up, without an empty title", () => {
    const { container } = render(
      <ProductCard image="/p.svg" productName="Gift card" brandName="" price={500} />,
    );
    const brand = container.querySelector('[data-slot="product-card-brand"]');
    expect(brand).toBeInTheDocument();
    expect(brand).not.toHaveAttribute("title");
  });

  it("does not crash on a currency code Intl rejects", () => {
    render(
      <ProductCard
        image="/p.svg"
        productName="Gift card"
        brandName="Acme"
        price={1290}
        currency="Baht"
      />,
    );
    expect(screen.getByText("1,290.00 Baht")).toHaveClass("ui-product-card-price");
  });

  it("omits the price when it is not a finite number", () => {
    const { container } = render(
      <ProductCard
        image="/p.svg"
        productName="Gift card"
        brandName="Acme"
        price={Number("1,290")}
      />,
    );
    expect(container.querySelector('[data-slot="product-card-price"]')).not.toBeInTheDocument();
    expect(screen.queryByText(/NaN/)).not.toBeInTheDocument();
  });

  it("lazy-loads the image", () => {
    render(<ProductCard image="/p.svg" productName="Gift card" brandName="Acme" price={500} />);
    expect(screen.getByRole("img")).toHaveAttribute("loading", "lazy");
  });
});
