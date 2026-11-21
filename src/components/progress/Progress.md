# Progress

**Purpose:** Shows how far along a task is, as a filled bar, when the amount done is known: an upload, a multi-step setup, a quota.

## When to use

- A task with a known total: uploading a file, steps completed, storage used.

## When not to use

- **Waiting with no known end:** TODO: the library has no Spinner or Skeleton yet. Progress with `value={null}` shows an empty track with no animation, so don't use it for this.
- **Showing a score or rating that isn't progress toward something:** TODO: the library has no Meter yet.
- **Short waits on a button:** follow the Button loading pattern (see `Button.md`).

## Anatomy

| Part              | What it is                                                                           |
| ----------------- | ------------------------------------------------------------------------------------ |
| Progress          | The wrapper. Holds the value and always renders the track and fill.                  |
| ProgressLabel     | Optional name above the bar, such as "Uploading". Put it inside Progress as a child. |
| ProgressValue     | Optional formatted value, aligned right on the same row, such as "45%".              |
| ProgressTrack     | The gray bar. Already included by Progress; you don't place it yourself.             |
| ProgressIndicator | The colored fill. Already included by Progress.                                      |

## Props and variants

Progress has no `variant` or `size` props. The track is 12px tall, full width, pill-shaped.

| Prop               | Default | What it does                                                                                       |
| ------------------ | ------- | -------------------------------------------------------------------------------------------------- |
| `value`            | —       | How much is done, between `min` and `max`. Required. `null` means unknown (see "When not to use"). |
| `min` / `max`      | 0 / 100 | The range.                                                                                         |
| `format`           | —       | `Intl.NumberFormat` options for ProgressValue and screen readers, such as `{ style: "percent" }`.  |
| `locale`           | —       | Locale for that formatting.                                                                        |
| `getAriaValueText` | —       | Custom text read by screen readers, such as "3 of 5 files".                                        |

## Labelling

Give every Progress a name: a ProgressLabel inside it, or `aria-label` when there's no visible label.

## Tokens used

| Token                | Where it's used    |
| -------------------- | ------------------ |
| `--muted`            | Track              |
| `--primary`          | Fill               |
| `--muted-foreground` | ProgressValue text |

Label and value text are 14px (label medium weight); the value uses fixed-width digits so it doesn't jitter. The track is a full pill and doesn't use `--radius`.

## Example

```tsx
<Progress value={45}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>
```
