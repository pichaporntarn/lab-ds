# Input

**Purpose:** A single-line text field for typing a short value: a name, email, search term, number or file.

## When to use

- Short free text the user types: name, email, password, quantity, search.
- Picking a file (`type="file"`).

## When not to use

- **Choosing from a known list:** use Select.
- **On/off values:** use Checkbox or Switch.
- **Long or multi-line text:** TODO: the library has no Textarea yet.
- **Dates:** TODO: the library has no date picker yet; `type="date"` falls back to the browser's own control.

## Props and variants

Input has no `variant` or `size` props. It takes every normal `<input>` prop (`type`, `name`, `value`, `defaultValue`, `placeholder`, `required`, `autoComplete`, …).

| Property | Value                                                                     |
| -------- | ------------------------------------------------------------------------- |
| Height   | 36px                                                                      |
| Width    | Fills its container                                                       |
| Text     | 16px on small screens (stops iOS zooming in on focus), 14px from 768px up |
| Shape    | Pill (2.2 × `--radius`)                                                   |
| Padding  | 12px left and right                                                       |

### States

| State          | How to set it  | What it looks like / does                |
| -------------- | -------------- | ---------------------------------------- |
| Placeholder    | `placeholder`  | Muted text                               |
| Disabled       | `disabled`     | 50% opacity, can't be focused or clicked |
| Invalid        | `aria-invalid` | Red border and red ring                  |
| Keyboard focus | (automatic)    | Ring around the field                    |

## Labelling and errors

- Always pair an Input with a visible Label (`id` + `htmlFor`). A placeholder is a hint, not a label: it disappears as soon as the user types.
- When the value is wrong, set `aria-invalid` and show the error as text below the field, linked with `aria-describedby`. TODO: the library has no Field or error-message component yet.

## Tokens used

| Token                | Where it's used                  |
| -------------------- | -------------------------------- |
| `--input`            | Field fill (50%)                 |
| `--muted-foreground` | Placeholder text                 |
| `--foreground`       | File-picker button text          |
| `--destructive`      | Invalid border and ring          |
| `--ring`             | Focus border and ring (30%)      |
| `--radius`           | Corner radius (2.2 × `--radius`) |

## Example

```tsx
<div className="grid gap-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" name="email" autoComplete="email" required />
</div>
```
