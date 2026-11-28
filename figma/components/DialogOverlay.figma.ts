// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=30-420
// source=packages/ui/src/components/dialog/dialog.tsx
// component=DialogOverlay
import figma from "figma";

// DialogContent already renders this overlay; use it directly only in a custom portal.
export default {
  example: figma.code`<DialogOverlay />`,
  imports: ['import { DialogOverlay } from "@tarnpcp/lab-ds"'],
  id: "dialog-overlay",
  metadata: { nestable: true },
};
