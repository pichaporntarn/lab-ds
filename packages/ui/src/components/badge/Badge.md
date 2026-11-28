# Badge

**Purpose:** A small pill that labels or shows the status of something nearby, such as "New", "Paid" or "3".

## When to use

- A short status on an item: "Draft", "Shipped", "Failed".
- A category or tag on a card or row.
- A count next to a label, such as unread items.

## When not to use

- **Anything the user clicks to do something:** use Button. A Badge can be a link (see below), but it is too small to be a main action.
- **Long text:** a Badge never wraps. Keep it to one or two words.
- **Status of a person:** use AvatarBadge.
- **Form errors:** show them as text by the field.
- TODO: team rule for which variant means which status (for example `success` for done, `destructive` for failed, `secondary` for neutral).

## Props and variants

### `variant` (default: `default`)

| Variant       | Looks like                              | Use for                            |
| ------------- | --------------------------------------- | ---------------------------------- |
| `default`     | Solid brand-colored fill, light text    | Emphasised labels, such as "New"   |
| `secondary`   | Soft neutral-gray fill                  | Neutral labels and tags            |
| `destructive` | Light red tint with red text            | Errors, failures, overdue          |
| `success`     | Light green tint with green text        | Done, paid, active                 |
| `outline`     | Border only, no fill                    | Low-emphasis tags                  |
| `ghost`       | No fill or border until hovered         | Very quiet labels in dense layouts |
| `link`        | Brand-colored text, underlined on hover | A badge that reads as a link       |

Badge has no `size` prop: it is always 20px tall with 12px medium text, pill-shaped.

### Icons

A Badge can hold an icon before or after its text; icons are 12px. Put `data-icon="inline-start"` or `data-icon="inline-end"` on the icon to tighten the padding on that side.

### Render as a link

`render={<a href="…" />}` makes the Badge a link. Linked `default`, `secondary`, `destructive`, `success` and `outline` badges get a hover color; plain badges don't react to hover (except `ghost` and `link`, which always do).

### States

| State          | How to set it                 | What it looks like    |
| -------------- | ----------------------------- | --------------------- |
| Invalid        | `aria-invalid`                | Red border            |
| Keyboard focus | (automatic, when it's a link) | Ring around the badge |

## Tokens used

| Token                    | Where it's used                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `--primary`              | `default` fill (80% on link hover); `link` text, mixed with 30% `--foreground` for 4.5:1 |
| `--primary-foreground`   | `default` text                                                                           |
| `--secondary`            | `secondary` fill                                                                         |
| `--secondary-foreground` | `secondary` text                                                                         |
| `--destructive`          | `destructive` text and tint (10% light, 20% dark); invalid border                        |
| `--success`              | `success` text and tint (10% light, 20% dark)                                            |
| `--border`               | `outline` border                                                                         |
| `--foreground`           | `outline` text                                                                           |
| `--muted`                | Hover fill for `ghost` and linked `outline`                                              |
| `--muted-foreground`     | Hover text for `ghost` and linked `outline`                                              |
| `--ring`                 | Focus border and ring                                                                    |
| `--radius`               | Corner radius: 2.2 × `--radius`, which makes the badge a pill                            |

## Example

```tsx
<Badge variant="success">Paid</Badge>
```
