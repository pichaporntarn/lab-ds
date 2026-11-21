# Switch

**Purpose:** Turns a single setting on or off, taking effect immediately, like a light switch.

## When to use

- A setting that applies as soon as it's flipped: "Dark mode", "Email notifications".

## When not to use

- **Options that are only saved when a form is submitted:** use Checkbox.
- **Choosing several items from a list:** use Checkbox.
- **Choosing one value from several:** use Select.
- **Starting an action:** use Button.

## Props and variants

### `size` (default: `default`)

| Size      | Track   | Thumb   |
| --------- | ------- | ------- |
| `sm`      | 28×16px | 16×12px |
| `default` | 44×20px | 24×16px |

The clickable area extends 12px left and right and 8px above and below the track.

Common props (from Base UI Switch):

| Prop                          | Default | What it does                                     |
| ----------------------------- | ------- | ------------------------------------------------ |
| `defaultChecked`              | `false` | Starts on.                                       |
| `checked` / `onCheckedChange` | —       | Control the state from outside.                  |
| `disabled`                    | `false` | Can't be changed; 50% opacity.                   |
| `name` / `value`              | —       | Form field name and the value submitted when on. |
| `id`                          | —       | Pair with a Label's `htmlFor`.                   |

### States

| State          | How to set it  | What it looks like                                  |
| -------------- | -------------- | --------------------------------------------------- |
| Off            | (default)      | Soft gray track, thumb on the left                  |
| On             | `checked`      | Brand-colored track, thumb slides right             |
| Disabled       | `disabled`     | 50% opacity; a Label placed right after it dims too |
| Invalid        | `aria-invalid` | Red border and red ring                             |
| Keyboard focus | (automatic)    | Ring around the track                               |

## Labelling

Every switch needs a visible label that names the setting, not the state ("Email notifications", not "On"). Place a Label right after it, connected with `id` and `htmlFor`.

## Tokens used

| Token                  | Where it's used               |
| ---------------------- | ----------------------------- |
| `--input`              | Track fill when off (90%)     |
| `--primary`            | Track fill and border when on |
| `--background`         | Thumb (light mode)            |
| `--foreground`         | Thumb when off (dark mode)    |
| `--primary-foreground` | Thumb when on (dark mode)     |
| `--destructive`        | Invalid border and ring       |
| `--ring`               | Focus border and ring (30%)   |

Track and thumb are full pills; they don't use `--radius`.

## Example

```tsx
<div className="flex items-center gap-2">
  <Switch id="dark-mode" checked={dark} onCheckedChange={setDark} />
  <Label htmlFor="dark-mode">Dark mode</Label>
</div>
```
