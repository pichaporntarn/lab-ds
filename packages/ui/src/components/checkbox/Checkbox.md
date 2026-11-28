# Checkbox

**Purpose:** Lets the user turn one option on or off, or pick any number of options from a list, usually as part of a form that is submitted later.

## When to use

- Agreeing to something before submitting: "I accept the terms".
- Choosing several items from a short list: notification types, filters.
- A single yes/no option in a form that is saved with a button.

## When not to use

- **A setting that takes effect immediately:** use Switch.
- **Choosing exactly one option:** use Select. TODO: the library has no RadioGroup yet.
- **Starting an action:** use Button.

## Props and variants

Checkbox has no `variant` or `size` props. The box is 16×16px; the clickable area extends 12px left and right and 8px above and below it (about 40×32px).

Common props (from Base UI Checkbox):

| Prop                          | Default | What it does                                          |
| ----------------------------- | ------- | ----------------------------------------------------- |
| `defaultChecked`              | `false` | Starts checked.                                       |
| `checked` / `onCheckedChange` | —       | Control the checked state from outside.               |
| `disabled`                    | `false` | Can't be changed; 50% opacity.                        |
| `name` / `value`              | —       | Form field name and the value submitted when checked. |
| `required`                    | `false` | Must be checked before the form submits.              |
| `id`                          | —       | Pair with a Label's `htmlFor`.                        |

TODO: `indeterminate` (the "some selected" state) is passed through by Base UI, but the component always shows a tick, never a dash. Don't use it until a dash icon is added.

### States

| State          | How to set it  | What it looks like                                  |
| -------------- | -------------- | --------------------------------------------------- |
| Unchecked      | (default)      | Soft gray box                                       |
| Checked        | `checked`      | Brand-colored box with a light tick                 |
| Disabled       | `disabled`     | 50% opacity; a Label placed right after it dims too |
| Invalid        | `aria-invalid` | Red border and red ring (brand border once checked) |
| Keyboard focus | (automatic)    | Ring around the box                                 |

## Labelling

Every checkbox needs a visible label. Place a Label right after it and connect them with `id` and `htmlFor`. The label then dims automatically when the checkbox is disabled.

## Tokens used

| Token                  | Where it's used             |
| ---------------------- | --------------------------- |
| `--input`              | Unchecked fill (90%)        |
| `--primary`            | Checked fill and border     |
| `--primary-foreground` | Tick color                  |
| `--destructive`        | Invalid border and ring     |
| `--ring`               | Focus border and ring (30%) |

The corner radius is a fixed 5px, not derived from `--radius`. TODO: confirm whether it should follow `--radius`.

## Example

```tsx
<div className="flex items-center gap-2">
  <Checkbox id="terms" name="terms" required />
  <Label htmlFor="terms">I accept the terms</Label>
</div>
```
