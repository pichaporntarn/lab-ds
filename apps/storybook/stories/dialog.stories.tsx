import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@your-scope/lab-ds";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";

// Dialog props plus DialogContent's `showCloseButton`, so the corner × can be toggled from controls.
type DialogStoryArgs = React.ComponentProps<typeof Dialog> & { showCloseButton?: boolean };

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  subcomponents: {
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  },
  tags: ["autodocs"],
  args: {
    modal: true,
    disablePointerDismissal: false,
    showCloseButton: true,
    onOpenChange: fn(),
  },
  argTypes: {
    modal: {
      control: "inline-radio",
      options: [true, false, "trap-focus"],
      table: { category: "Behaviour" },
    },
    disablePointerDismissal: { control: "boolean", table: { category: "Behaviour" } },
    showCloseButton: {
      control: "boolean",
      description: "DialogContent: show the × close button in the top-right corner.",
      table: { category: "Appearance", defaultValue: { summary: "true" } },
    },
    open: { control: false },
    defaultOpen: { control: false },
    children: { control: false },
    actionsRef: { control: false },
    handle: { control: false },
    triggerId: { control: false },
    defaultTriggerId: { control: false },
  },
  render: ({ showCloseButton, ...args }) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Change your name and username. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="dialog-name">Name</Label>
            <Input id="dialog-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dialog-username">Username</Label>
            <Input id="dialog-username" defaultValue="@peduarte" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save changes</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<DialogStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

// The popup renders in a portal on document.body, outside the story canvas.
const openDialog = async (canvasElement: HTMLElement, name: string) => {
  await userEvent.click(within(canvasElement).getByRole("button", { name }));
  return screen.findByRole("dialog");
};

/** A short form task: title, description, fields, Cancel and a main action. Every Dialog prop is wired to a control. */
export const Playground: Story = {};

// ---------- Props ----------

/** `DialogFooter showCloseButton` adds an outline "Close" button. Use it for dialogs that only inform. */
export const FooterCloseButton: Story = {
  parameters: { controls: { include: ["showCloseButton"] } },
  render: ({ showCloseButton, ...args }) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>View shortcuts</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>Press ? anywhere to open this list again.</DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          <dt className="font-medium">⌘ K</dt>
          <dd className="text-muted-foreground">Search</dd>
          <dt className="font-medium">⌘ S</dt>
          <dd className="text-muted-foreground">Save</dd>
        </dl>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, "View shortcuts");
    // Corner × plus the footer's text button.
    await expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(2);
  },
};

/** `showCloseButton={false}` hides the corner ×. Only do this when the footer has its own Cancel or Close. */
export const WithoutCornerClose: Story = {
  args: { showCloseButton: false },
  parameters: { controls: { include: ["showCloseButton"] } },
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, "Edit profile");
    await expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    await expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  },
};

function DestructiveConfirmation(args: DialogStoryArgs) {
  const { showCloseButton, ...rootArgs } = args;
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  return (
    <Dialog {...rootArgs}>
      <DialogTrigger render={<Button variant="destructive" />}>Delete project</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton} initialFocus={cancelRef}>
        <DialogHeader>
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>
            “Website redesign” and its 24 files will be deleted. This can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose ref={cancelRef} render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Destructive confirmation: a `destructive` main action, Cancel always present, and
 * `initialFocus` on Cancel so a stray Enter doesn't delete. Clicking outside doesn't close it.
 */
export const Destructive: Story = {
  args: { disablePointerDismissal: true },
  render: (args) => <DestructiveConfirmation {...args} />,
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, "Delete project");
    await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
  },
};

/** `disablePointerDismissal`: clicking the backdrop no longer closes the dialog. Escape and close buttons still do. */
export const DisablePointerDismissal: Story = {
  args: { disablePointerDismissal: true },
  play: async ({ args, canvasElement }) => {
    const dialog = await openDialog(canvasElement, "Edit profile");
    await userEvent.click(document.body);
    await expect(dialog).toBeInTheDocument();
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false, expect.anything());
  },
};

/** `modal={false}`: the page behind stays scrollable and clickable while the dialog is open. */
export const NonModal: Story = {
  args: { modal: false },
};

function ControlledDialog(args: DialogStoryArgs) {
  const { showCloseButton, onOpenChange, ...rootArgs } = args;
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const save = () => {
    setSaving(true);
    // Stand-in for a network request: close only after the save "succeeds".
    setTimeout(() => {
      setSaving(false);
      setOpen(false);
    }, 600);
  };
  return (
    <Dialog
      {...rootArgs}
      open={open}
      onOpenChange={(next, details) => {
        setOpen(next);
        onOpenChange?.(next, details);
      }}
    >
      <DialogTrigger render={<Button variant="outline" />}>Rename file</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>Rename file</DialogTitle>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="dialog-filename">File name</Label>
          <Input id="dialog-filename" defaultValue="quarterly-report.pdf" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button onClick={save} disabled={saving}>
            {saving ? "Renaming…" : "Rename"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** `open` + `onOpenChange`: the app decides when to close, here after a save finishes. */
export const Controlled: Story = {
  render: (args) => <ControlledDialog {...args} />,
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement, "Rename file");
    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    await expect(screen.getByRole("button", { name: "Renaming…" })).toBeDisabled();
    await waitFor(() => expect(dialog).not.toBeInTheDocument(), { timeout: 2000 });
  },
};

// ---------- Behaviour ----------

/** Opening moves focus inside; Escape closes and returns focus to the trigger. */
export const KeyboardAndFocus: Story = {
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Edit profile" });
    const dialog = await openDialog(canvasElement, "Edit profile");
    await expect(dialog).toHaveAccessibleName("Edit profile");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false, expect.anything());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/** By default, clicking the backdrop closes the dialog. */
export const OutsideClickCloses: Story = {
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement, "Edit profile");
    await userEvent.click(document.body);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
