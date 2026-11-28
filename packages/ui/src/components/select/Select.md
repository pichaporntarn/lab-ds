# Select

**Purpose:** Lets the user pick one value from a list that opens from a button, such as a country, a sort order or a size.

## When to use

- Choosing one option from a list of about five or more known values.
- Saving space when the options don't need to be visible all the time.

## When not to use

- **Two or three options that should all be visible:** TODO: the library has no RadioGroup or SegmentedControl yet.
- **On/off:** use Switch or Checkbox.
- **Very long lists people search in** (hundreds of items): TODO: the library has no Combobox yet.
- **Actions** ("Edit", "Delete"): TODO: the library has no Menu yet. Don't use Select as an action menu.
- **Free text:** use Input.

## Anatomy

| Part            | What it is                                                                             |
| --------------- | -------------------------------------------------------------------------------------- |
| Select          | Wraps everything and holds the value. Renders nothing itself.                          |
| SelectTrigger   | The button that opens the list. Includes the up/down chevron.                          |
| SelectValue     | Inside the trigger: the selected item's label, or a placeholder.                       |
| SelectContent   | The popup list. Includes scroll arrows when the list is taller than the screen allows. |
| SelectGroup     | Optional group of related items.                                                       |
| SelectLabel     | Optional small heading for a group.                                                    |
| SelectItem      | One option. Shows a tick when selected.                                                |
| SelectSeparator | Optional line between groups.                                                          |

SelectScrollUpButton and SelectScrollDownButton also exist, but SelectContent already includes them.

## Props and variants

### Select (the wrapper)

| Prop                      | Default | What it does                                                                                                                       |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `items`                   | —       | The options' labels, as `{ value: label }` or `[{ value, label }]`. **Pass it** so SelectValue shows the label, not the raw value. |
| `defaultValue`            | —       | Starting value.                                                                                                                    |
| `value` / `onValueChange` | —       | Control the value from outside.                                                                                                    |
| `name`                    | —       | Form field name.                                                                                                                   |
| `required` / `disabled`   | `false` | Must have a value / can't be opened.                                                                                               |

TODO: `multiple` is supported by Base UI but hasn't been designed or tested in this library. Don't use it yet.

### SelectTrigger

| Prop   | Default   | What it does                        |
| ------ | --------- | ----------------------------------- |
| `size` | `default` | `default` 36px tall, `sm` 32px tall |

The trigger is only as wide as its content; set a width with `className` (for example `w-48`) to keep it steady as the value changes.

### SelectValue

| Prop          | What it does                                |
| ------------- | ------------------------------------------- |
| `placeholder` | Muted text shown while nothing is selected. |

### SelectContent

| Prop                    | Default        | What it does                                                                                                                                                    |
| ----------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `alignItemWithTrigger`  | `true`         | The list opens over the trigger with the selected item lined up on it (like a native select), with no animation. Set `false` to open below the trigger instead. |
| `side` / `sideOffset`   | `bottom` / 4px | Where the list opens when `alignItemWithTrigger` is `false`.                                                                                                    |
| `align` / `alignOffset` | `center` / 0   | How it lines up with the trigger.                                                                                                                               |

### SelectItem

| Prop       | What it does                      |
| ---------- | --------------------------------- |
| `value`    | The value this option selects.    |
| `disabled` | Shown at 50% and can't be picked. |

### States

| State            | How to set it                   | What it looks like      |
| ---------------- | ------------------------------- | ----------------------- |
| Placeholder      | (no value)                      | Muted trigger text      |
| Disabled         | `disabled`                      | 50% opacity             |
| Invalid          | `aria-invalid` on SelectTrigger | Red border and red ring |
| Keyboard focus   | (automatic)                     | Ring around the trigger |
| Highlighted item | (hover or arrow keys)           | Accent fill             |

## Labelling

Pair the trigger with a visible Label: give SelectTrigger an `id` and the Label a matching `htmlFor`.

## Tokens used

| Token                  | Where it's used                                  |
| ---------------------- | ------------------------------------------------ |
| `--input`              | Trigger fill (50%)                               |
| `--muted-foreground`   | Placeholder, chevron, group labels               |
| `--popover`            | List background and scroll-arrow background      |
| `--popover-foreground` | List text                                        |
| `--foreground`         | 1px outline around the list (5% light, 10% dark) |
| `--accent`             | Highlighted item fill                            |
| `--accent-foreground`  | Highlighted item text                            |
| `--border`             | Separator                                        |
| `--destructive`        | Invalid border and ring                          |
| `--ring`               | Focus border and ring (30%)                      |
| `--radius`             | Trigger and list corners (2.2 ×), items (1.8 ×)  |

Trigger and items use 14px text (items medium weight); group labels 12px. The list is at least as wide as the trigger (minimum 144px) and scrolls when taller than the space available.

## Example

```tsx
const sizes = { s: "Small", m: "Medium", l: "Large" };

<div className="grid gap-2">
  <Label htmlFor="size">Size</Label>
  <Select items={sizes} name="size">
    <SelectTrigger id="size" className="w-48">
      <SelectValue placeholder="Choose a size" />
    </SelectTrigger>
    <SelectContent>
      {Object.entries(sizes).map(([value, label]) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>;
```
