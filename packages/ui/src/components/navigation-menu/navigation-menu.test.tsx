import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu";

function Menu() {
  return (
    <NavigationMenu className="w-full" aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/shoes">Shoes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/about" className="ui-navigation-menu-trigger" active>
            About
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

describe("NavigationMenu", () => {
  it("renders a nav landmark and merges className", () => {
    render(<Menu />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toHaveClass("ui-navigation-menu", "w-full");
    expect(nav).toHaveAttribute("data-slot", "navigation-menu");
  });

  it("renders a top-level link with the trigger look and active state", () => {
    render(<Menu />);
    const link = screen.getByRole("link", { name: "About" });
    expect(link).toHaveAttribute("href", "/about");
    expect(link).toHaveClass("ui-navigation-menu-link", "ui-navigation-menu-trigger");
    expect(link).toHaveAttribute("data-active");
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("opens the content when the trigger is clicked", async () => {
    render(<Menu />);
    const trigger = screen.getByRole("button", { name: "Products" });
    expect(trigger).toHaveClass("ui-navigation-menu-trigger");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(await screen.findByRole("link", { name: "Shoes" })).toHaveAttribute("href", "/shoes");
  });
});
