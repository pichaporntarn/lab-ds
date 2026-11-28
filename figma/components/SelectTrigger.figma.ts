// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=29-444
// source=packages/ui/src/components/select/select.tsx
// component=SelectTrigger
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { default: "default", sm: "sm" });
// Focus is an interaction state with no prop. Disabled lives on the <Select> root.
const state = instance.getEnum("State", {
  Placeholder: "placeholder",
  Filled: "filled",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});
const value = instance.findText("Value");
const text = value && value.type === "TEXT" ? value.textContent : "";
const showsPlaceholder = state === "placeholder" || state === "disabled" || state === "invalid";

export default {
  example: figma.code`<SelectTrigger${size !== "default" ? ` size="${size}"` : ""}${state === "invalid" ? " aria-invalid" : ""}>
  <SelectValue${showsPlaceholder ? ` placeholder="${text}"` : ""} />
</SelectTrigger>`,
  imports: ['import { SelectTrigger, SelectValue } from "@tarnpcp/lab-ds"'],
  id: "select-trigger",
  metadata: { nestable: true },
};
