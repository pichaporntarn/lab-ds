# Button

**Purpose:** Triggers an action on the current page, such as submitting, saving, opening a dialog or deleting.

## When to use

- The user starts an action: save, continue, add, delete, open a dialog or menu.
- You need a compact icon-only action, such as a toolbar action or the close (×) control in a dialog corner. The library's Dialog uses a `ghost` `icon-sm` Button for its corner close and an `outline` Button for a "Close" footer action.
- You need button styling on a link (see "Render as a link" below), for example a "Continue" link that should look like a call to action.

## When not to use

- **On/off settings or picking items:** use Switch or Checkbox.
- **Choosing one value from a list:** use Select.
- **Plain navigation inside running text:** use an ordinary text link. If something only navigates but must look like a button, render the Button as a link instead of using a button with a click handler.
- **Showing a status or label that does nothing when clicked:** use Badge.
- TODO: team rule on how many `default` (primary) buttons may appear in one view or one group.

## Props and variants

### `variant` (default: `default`)

| Variant       | Looks like                                                 | Use for                                                          |
| ------------- | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| `default`     | Solid brand-colored fill, light text                       | The main action in an area                                       |
| `outline`     | Page-colored fill with a border (transparent in dark mode) | Secondary actions next to a primary one, such as Cancel or Close |
| `secondary`   | Soft neutral-gray fill                                     | Lower-emphasis actions                                           |
| `ghost`       | No fill or border until hovered                            | Toolbars, icon-only actions, dense layouts                       |
| `destructive` | Light red tint with red text (not a solid red fill)        | Deleting or other actions that can't be undone                   |
| `link`        | Brand-colored text, underlined on hover, no fill           | Actions that should read as inline text                          |

All variants are pill-shaped.

### `size` (default: `default`)

Text buttons:

| Size      | Height | Text size |
| --------- | ------ | --------- |
| `xs`      | 24px   | 12px      |
| `sm`      | 32px   | 14px      |
| `default` | 36px   | 14px      |
| `lg`      | 40px   | 14px      |

Icon-only buttons (square):

| Size      | Box     |
| --------- | ------- |
| `icon-xs` | 24×24px |
| `icon-sm` | 32×32px |
| `icon`    | 36×36px |
| `icon-lg` | 40×40px |

Icons inside a button are 16px, or 12px at `xs` and `icon-xs`. A button can hold an icon before or after its label. Icon-only buttons need an accessible label (`aria-label`), as in the example below.

TODO: confirm whether `xs`, `icon-xs` and `icon-sm` (24px and 32px) are acceptable as touch targets on mobile.

### States

| State                  | How to set it                        | What it looks like / does                                                                                      |
| ---------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Disabled               | `disabled`                           | 50% opacity, can't be clicked or focused                                                                       |
| Disabled but focusable | `disabled` + `focusableWhenDisabled` | Looks disabled and can't be clicked, but stays in the keyboard tab order (useful so a tooltip can explain why) |
| Invalid                | `aria-invalid`                       | Red border and red focus ring, on every variant                                                                |
| Expanded               | `aria-expanded`                      | `outline`, `secondary` and `ghost` keep their hover look while the menu or popover they open is showing        |
| Keyboard focus         | (automatic)                          | Ring around the button; red-tinted ring on `destructive`                                                       |
| Pressed                | (automatic)                          | Shifts down 1px while pressed, except buttons that open a popup                                                |

There is no loading prop. The stories show loading as a disabled button with a spinning icon and a progress label ("Saving…").

### Render as a link

`render` with `nativeButton={false}` puts Button styling on another element, such as a link: `render={<a href="…" />}`.

## Tokens used

Colors are semantic tokens from the theme; changing a token re-themes every button. Each has light and dark values.

| Token                    | Where it's used                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `--primary`              | `default` fill (80% on hover); `link` text                                                                           |
| `--primary-foreground`   | `default` text                                                                                                       |
| `--secondary`            | `secondary` fill; on hover it is mixed with 5% `--foreground`                                                        |
| `--secondary-foreground` | `secondary` text                                                                                                     |
| `--background`           | `outline` fill (light mode)                                                                                          |
| `--border`               | `outline` border                                                                                                     |
| `--muted`                | Hover and expanded fill for `outline` and `ghost` (`ghost` uses 50% in dark mode)                                    |
| `--foreground`           | Hover and expanded text for `outline` and `ghost`                                                                    |
| `--input`                | `outline` hover fill in dark mode (30%)                                                                              |
| `--destructive`          | `destructive` text and tinted fill (10% light, 20% dark; deeper on hover); red border and ring for the invalid state |
| `--ring`                 | Keyboard focus border and ring (ring at 30%)                                                                         |
| `--radius`               | Corner radius: 2.6 × `--radius`, which makes the button a pill at every size                                         |

Text is 14px medium weight (12px at `xs`) in the surrounding font, which is the app's `--font-sans` (Inter by default).

## Example

Icon-only button, from the `Sizes` story:

```tsx
<Button size="icon" aria-label="Add">
  <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
</Button>
```
