# Dialog

**Purpose:** A window over the page that holds a short, focused task or decision the user started, and blocks the rest of the page until they finish or dismiss it.

## When to use

- A short task the user started that needs their full attention, and that they should finish without leaving the page: rename an item, edit a few fields, confirm settings.
- Confirming a decision with real consequences before it happens, such as deleting something that can't be restored.
- A critical message that stops the user from losing work, such as a session about to time out.

## When not to use

- **Messages that don't need a response** (saved, sent, copied): show them inline on the page. TODO: the library has no Toast component yet.
- **Errors you can show next to the field or area they belong to:** show them inline.
- **Long or complex flows, large tables or lots of content:** use a separate page. The dialog is at most 448px wide and has no built-in scrolling (see the TODO under Layout).
- **Tasks people repeat often:** a dialog adds a step every time; put the controls on the page.
- **Small pieces of information with a control or two, anchored to a button:** TODO: the library has no Popover or Menu yet.
- **Content nobody asked for** (promotions, newsletter sign-ups, prompts on page load): don't interrupt with a dialog.
- **A dialog opened from inside another dialog:** avoid it. Close the first one, or fit the step into it. The component allows nesting, but most guidelines (Atlassian, Apple) advise against it.
- **Urgent confirmations where clicking outside must not dismiss:** TODO: the library has no AlertDialog yet. Until it does, use Dialog with `disablePointerDismissal` (see below).

## Anatomy

A dialog is assembled from parts. Use these in this order:

| Part              | What it is                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| Dialog            | Wraps everything and holds the open/closed state. Renders nothing itself.                                           |
| DialogTrigger     | The control that opens the dialog. Usually rendered as a Button.                                                    |
| DialogContent     | The dialog window. Also adds the dimmed backdrop and, by default, an × close button in the top-right corner.        |
| DialogHeader      | Stacks the title and description.                                                                                   |
| DialogTitle       | The heading. **Always include one**: screen readers announce it as the dialog's name.                               |
| DialogDescription | Optional supporting text under the title. Include it when it adds information; don't use it to restate the buttons. |
| (your content)    | Fields or other content between the header and footer.                                                              |
| DialogFooter      | The action buttons.                                                                                                 |
| DialogClose       | Closes the dialog when pressed. Render it as a Button for a Cancel action.                                          |

DialogOverlay and DialogPortal also exist, but DialogContent already includes both. You don't place them yourself.

## Props and variants

Dialog has no `variant` or `size` props. Width, padding and corners are fixed (see Layout).

### Dialog (the wrapper)

| Prop                      | Default | What it does                                                                                                                                                                                               |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `defaultOpen`             | `false` | Starts the dialog open.                                                                                                                                                                                    |
| `open` / `onOpenChange`   | —       | Control the open state from outside, for example to close the dialog after a save succeeds. `onOpenChange` is told why it is closing (Escape, click outside, close button).                                |
| `modal`                   | `true`  | `true`: keyboard focus stays inside, the page behind can't scroll or be clicked. `false`: the page behind stays usable. `'trap-focus'`: focus stays inside but the page can still scroll and be clicked.   |
| `disablePointerDismissal` | `false` | When `true`, clicking the backdrop no longer closes the dialog. Escape and close buttons still work. Use it for forms where an accidental outside click would lose input, and for important confirmations. |

TODO: decide a team default for outside-click dismissal. Guidelines disagree: Atlassian closes on backdrop click, Carbon only for purely informational dialogs.

### DialogContent

| Prop              | Default         | What it does                                                                                                                                                                                                                                   |
| ----------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `showCloseButton` | `true`          | Shows the × button in the top-right corner (a ghost, 32px icon Button labelled "Close"). Keep it on unless the footer has its own Cancel or Close button: touch screen-reader users need a visible way out.                                    |
| `initialFocus`    | first focusable | Which element gets keyboard focus when the dialog opens. By default it's the first focusable element (when opened by touch, the dialog itself, so the on-screen keyboard doesn't pop up). For destructive confirmations, point this at Cancel. |
| `finalFocus`      | the trigger     | Where focus goes when the dialog closes. Leave the default unless the trigger no longer exists (for example, it was deleted by the dialog's action).                                                                                           |

### DialogFooter

| Prop              | Default | What it does                                                  |
| ----------------- | ------- | ------------------------------------------------------------- |
| `showCloseButton` | `false` | Adds an `outline` Button labelled "Close" after your buttons. |

### DialogTrigger and DialogClose

Both take `render` to look like another component, usually a Button: `render={<Button variant="outline" />}`.

## Behavior and accessibility

These work out of the box; don't rebuild them:

- Opening moves keyboard focus into the dialog; Tab and Shift+Tab stay inside it while it's open.
- Escape closes it. Closing returns focus to the control that opened it.
- The dialog is announced as a dialog, named by its title and described by its description.
- With the default `modal`, the page behind can't be scrolled or clicked.

## Content guidelines

These follow WAI-ARIA, Carbon, Atlassian and Apple HIG guidance.

- **Title:** short and specific; ideally the same verb as the button that opened it ("Edit profile", "Delete project?"). Don't title it "Error" or "Warning".
- **Buttons:** usually two, never more than three. Label them with specific verbs ("Save changes", "Delete"), not "Yes"/"No" or "OK". The main button's label should match the title. Call the dismiss action "Cancel".
- **Button order:** the footer puts buttons in a row aligned right on screens 640px and wider, so put Cancel first and the main action last (rightmost). On narrower screens the footer stacks them full-width in reverse order, so the main action ends up on top.
- **Destructive confirmations:** use a `destructive` Button for the action, always offer Cancel, and set `initialFocus` to Cancel so a stray Enter doesn't delete anything.
- TODO: team rule for button variants in the footer (for example, `default` for the main action and `outline` for Cancel).

## Layout

| Property   | Value                                                                                |
| ---------- | ------------------------------------------------------------------------------------ |
| Position   | Centered on screen, horizontally and vertically                                      |
| Width      | 448px max on screens 640px and wider; below that, full width minus 16px on each side |
| Padding    | 24px                                                                                 |
| Gap        | 24px between header, content and footer                                              |
| Corners    | 2.6 × `--radius` (about 36px at the default radius)                                  |
| Elevation  | Large shadow plus a faint 1px outline                                                |
| Backdrop   | Black at 30%, with a light blur where the browser supports it                        |
| Motion     | Fades and scales in from 95% when opening, the reverse when closing (100ms)          |
| Header gap | 6px between title and description                                                    |
| Footer gap | 8px between buttons                                                                  |

TODO: the dialog has no maximum height or scroll area, so very tall content can run off small screens. Keep content short until this is decided (common guidance: scroll the body and keep the header and footer fixed).

TODO: the × close button sits at a fixed position in the top-right corner. Confirm a long title won't run under it.

## Tokens used

Each color token has light and dark values; changing a token re-themes every dialog.

| Token                  | Where it's used                                                                |
| ---------------------- | ------------------------------------------------------------------------------ |
| `--popover`            | Dialog background                                                              |
| `--popover-foreground` | Default text color inside the dialog                                           |
| `--foreground`         | 1px outline around the dialog (5% light, 10% dark); description links on hover |
| `--muted-foreground`   | Description text                                                               |
| `--secondary`          | Fill behind the × close button                                                 |
| `--radius`             | Corner radius (2.6 × `--radius`)                                               |
| `--font-heading`       | Title font                                                                     |

The backdrop uses plain black at 30%, not a theme token, so it doesn't change with the theme. TODO: confirm whether it should be tokenized.

Type: title 16px medium in the heading font; body and description 14px. The × button and the footer's Close button also use Button's tokens (see `Button.md`).

## Example

Destructive confirmation, from the `Destructive` story. The main action uses a `destructive` Button, Cancel gets focus when the dialog opens, and clicking outside doesn't close it:

```tsx
const cancelRef = React.useRef<HTMLButtonElement>(null);

<Dialog disablePointerDismissal>
  <DialogTrigger render={<Button variant="destructive" />}>Delete project</DialogTrigger>
  <DialogContent initialFocus={cancelRef}>
    <DialogHeader>
      <DialogTitle>Delete project?</DialogTitle>
      <DialogDescription>
        “Website redesign” and its 24 files will be deleted. This can't be undone.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose ref={cancelRef} render={<Button variant="outline" />}>
        Cancel
      </DialogClose>
      <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```

Storybook (Components/Dialog) also covers a form dialog, a footer Close button, hiding the corner ×, `disablePointerDismissal`, `modal={false}` and a controlled dialog that closes after a save.
