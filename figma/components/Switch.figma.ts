// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=26-426
// source=packages/ui/src/components/switch/switch.tsx
// component=Switch
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { default: "default", sm: "sm" });
const checked = instance.getEnum("Checked", { true: true, false: false });
// Focus is an interaction state with no prop.
const state = instance.getEnum("State", {
  Default: "default",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});

export default {
  example: figma.code`<Switch${size !== "default" ? ` size="${size}"` : ""}${checked ? " defaultChecked" : ""}${state === "disabled" ? " disabled" : ""}${state === "invalid" ? " aria-invalid" : ""} />`,
  imports: ['import { Switch } from "@tarnpcp/lab-ds"'],
  id: "switch",
  metadata: { nestable: true },
};
