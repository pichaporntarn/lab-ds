// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=25-534
// source=packages/ui/src/components/label/label.tsx
// component=Label
import figma from "figma";
const instance = figma.selectedInstance;

// State=Disabled has no Label prop: it is styled by a disabled Checkbox or Switch before it.
const text = instance.getString("Text");

export default {
  example: figma.code`<Label htmlFor="TODO: control id">${text}</Label>`,
  imports: ['import { Label } from "@tarnpcp/lab-ds"'],
  id: "label",
  metadata: { nestable: true },
};
