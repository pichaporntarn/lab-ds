// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=30-394
// source=packages/ui/src/components/dialog/dialog.tsx
// component=Dialog
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const showBody = instance.getBoolean("Show body");
const showFooter = instance.getBoolean("Show footer");
const showCloseButton = instance.getBoolean("Show close button");

const body = instance.findText("Body text");
const bodyText = body && body.type === "TEXT" ? body.textContent : "";

// Footer actions are Button instances; render whatever buttons the design holds.
const actions = instance.findConnectedInstances(() => true, { path: ["Dialog Footer"] });
const action = (i) => {
  const a = actions[i];
  return a && a.type === "INSTANCE"
    ? figma.code`
      ${a.executeTemplate().example}`
    : "";
};

export default {
  example: figma.code`<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>${title}</DialogTrigger>
  <DialogContent${showCloseButton ? "" : " showCloseButton={false}"}>
    <DialogHeader>
      <DialogTitle>${title}</DialogTitle>
      <DialogDescription>${description}</DialogDescription>
    </DialogHeader>${
      showBody
        ? figma.code`
    <p>${bodyText}</p>`
        : ""
    }${
      showFooter
        ? figma.code`
    <DialogFooter>${action(0)}${action(1)}${action(2)}
    </DialogFooter>`
        : ""
    }
  </DialogContent>
</Dialog>`,
  imports: [
    'import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@tarnpcp/lab-ds"',
  ],
  id: "dialog",
  metadata: { nestable: false },
};
