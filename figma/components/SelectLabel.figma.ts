// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=29-462
// source=packages/ui/src/components/select/select.tsx
// component=SelectLabel
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");

export default {
  example: figma.code`<SelectLabel>${text}</SelectLabel>`,
  imports: ['import { SelectLabel } from "@tarnpcp/lab-ds"'],
  id: "select-label",
  metadata: { nestable: true },
};
