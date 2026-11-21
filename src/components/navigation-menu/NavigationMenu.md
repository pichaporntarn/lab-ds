# NavigationMenu

**Purpose:** The main navigation bar of a site: a row of top-level links, some of which open a panel of more links.

## When to use

- A site header with a handful of sections, where some sections group several pages (for example "Products" opening a panel of product categories).
- Desktop-width layouts with room for the links in one row.

## When not to use

- **Actions** ("Edit", "Delete", "Log out"): TODO: the library has no Menu yet. NavigationMenu is for moving between pages only.
- **Picking a value:** use Select.
- **Switching views inside one page:** TODO: the library has no Tabs yet.
- **Small screens:** the bar does not collapse. TODO: decide the mobile pattern (for example a Dialog or drawer with the same links).
- **Sidebars and long nested trees:** TODO: no Sidebar component yet.

## Anatomy

| Part                  | What it is                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------- |
| NavigationMenu        | Wraps everything and renders a `<nav>`. Already includes the floating panel (NavigationMenuPositioner). |
| NavigationMenuList    | The row of top-level items (`<ul>`).                                                                    |
| NavigationMenuItem    | One top-level item (`<li>`). Holds either a trigger + content, or a single link.                        |
| NavigationMenuTrigger | The button that opens an item's panel. Includes the down chevron, which flips while the panel is open.  |
| NavigationMenuContent | The panel's contents for one item. Shown inside the shared floating panel, which resizes between items. |
| NavigationMenuLink    | A link. Use it inside NavigationMenuContent, or directly in an item for a top-level link.               |

NavigationMenuPositioner is exported too, but NavigationMenu already renders it. Don't add another one.

## Props and variants

### NavigationMenu

| Prop                      | Default | What it does                                                              |
| ------------------------- | ------- | ------------------------------------------------------------------------- |
| `align`                   | `start` | How the panel lines up with the open trigger: `start`, `center` or `end`. |
| `value` / `onValueChange` | —       | Control which item is open from outside (`null` when closed).             |
| `defaultValue`            | —       | Item open on first render.                                                |
| `aria-label`              | —       | Name of the landmark. **Set it** when the page has more than one `<nav>`. |

TODO: `orientation="vertical"` is supported by Base UI but hasn't been designed or tested in this library. Don't use it yet.

### NavigationMenuTrigger

| Prop       | What it does                      |
| ---------- | --------------------------------- |
| `disabled` | Shown at 50% and can't be opened. |

### NavigationMenuLink

| Prop        | What it does                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------- |
| `href`      | Where the link goes.                                                                               |
| `active`    | Marks the current page: muted fill and `aria-current="page"`.                                      |
| `render`    | Render a framework link instead of `<a>`, for example `render={<Link href="/docs" />}` in Next.js. |
| `className` | Add `ui-navigation-menu-trigger` to make a top-level link look like a trigger (see below).         |

### Top-level link with the trigger look

A link placed directly in a NavigationMenuItem should match the triggers beside it. Add the trigger class:

```tsx
<NavigationMenuLink href="/docs" className="ui-navigation-menu-trigger">
  Docs
</NavigationMenuLink>
```

`ui-navigation-menu-trigger` is public API: renaming it is a breaking change. shadcn's `navigationMenuTriggerStyle()` doesn't exist in this library; use the class instead.

### States

| State          | How to set it             | What it looks like                             |
| -------------- | ------------------------- | ---------------------------------------------- |
| Hover / focus  | (automatic)               | Muted fill                                     |
| Keyboard focus | (automatic)               | Ring around the trigger or top-level link      |
| Open           | (hover or click trigger)  | Muted fill (50%), chevron flipped, panel shown |
| Active link    | `active` on the link      | Muted fill (50%), `aria-current="page"`        |
| Disabled       | `disabled` on the trigger | 50% opacity, can't be opened                   |

## Content layout

NavigationMenuContent has no width of its own; the panel takes the size of what you put in it. Set the layout with `className`, for example a list `<ul className="grid w-96 gap-1">` or a two-column grid `md:grid-cols-2`. For links with a description, put a title and a muted line inside the link:

```tsx
<NavigationMenuLink href="/docs/install" className="flex-col items-start gap-1">
  <span className="font-medium">Installation</span>
  <span className="text-muted-foreground">Add the package to a Next.js app.</span>
</NavigationMenuLink>
```

TODO: decide standard panel widths and whether to add a ready-made "link with description" part.

## Tokens used

| Token                  | Where it's used                                                  |
| ---------------------- | ---------------------------------------------------------------- |
| `--muted`              | Hover, focus, open and active fills                              |
| `--popover`            | Panel background                                                 |
| `--popover-foreground` | Panel text                                                       |
| `--foreground`         | 1px outline around the panel (5% light, 10% dark)                |
| `--ring`               | Keyboard focus ring (30%)                                        |
| `--radius`             | Triggers, top-level links and panel (2.2 ×), panel links (1.8 ×) |

Triggers are 36px tall with medium-weight 14px text; links use 14px text. The panel opens 8px below the trigger and animates its size when moving between items.

## Example

```tsx
<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Shop</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-64 gap-1">
          <li>
            <NavigationMenuLink href="/shop/new">New arrivals</NavigationMenuLink>
          </li>
          <li>
            <NavigationMenuLink href="/shop/sale">Sale</NavigationMenuLink>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/about" className="ui-navigation-menu-trigger">
        About
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```
