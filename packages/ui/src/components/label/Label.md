# Label

**Purpose:** The visible name of a form control, such as an Input, Checkbox, Switch or Select.

## When to use

- Above or beside every form control. Clicking the label focuses (or toggles) its control.

## When not to use

- **Headings or plain text that isn't tied to a control:** use a heading or paragraph.
- **Error or help text under a field:** use plain text linked with `aria-describedby`. TODO: the library has no Field or help-text component yet.
- **Group headings inside a Select list:** use SelectLabel.

## Props and variants

Label has no `variant` or `size` props. It renders a `<label>` and takes every normal label prop; the important one is `htmlFor`, set to the control's `id`.

| Property | Value                                              |
| -------- | -------------------------------------------------- |
| Text     | 14px, medium weight, line height 1                 |
| Layout   | Inline row with an 8px gap, so it can hold an icon |

### Disabled

When a Label comes right after a disabled Checkbox or Switch (as a sibling), it dims to 50% and shows a not-allowed cursor. For other controls, a disabled control does not dim its Label. TODO: decide whether Labels for disabled Inputs and Selects should dim too.

TODO: team rule for marking required or optional fields.

## Tokens used

Label uses no color tokens of its own; it inherits the surrounding text color and font.

## Example

```tsx
<div className="flex items-center gap-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Email notifications</Label>
</div>
```
