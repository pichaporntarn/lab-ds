// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=25-418
// source=packages/ui/src/components/checkbox/checkbox.tsx
// component=Checkbox
import figma from "figma";
const instance = figma.selectedInstance;

const checked = instance.getEnum("Checked", { true: true, false: false });
// Focus is an interaction state with no prop.
const state = instance.getEnum("State", {
  Default: "default",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});

export default {
  example: figma.code`<Checkbox${checked ? " defaultChecked" : ""}${state === "disabled" ? " disabled" : ""}${state === "invalid" ? " aria-invalid" : ""} />`,
  imports: ['import { Checkbox } from "@tarnpcp/lab-ds"'],
  id: "checkbox",
  metadata: { nestable: true },
};
