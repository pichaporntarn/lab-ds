// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=25-574
// source=packages/ui/src/components/input/input.tsx
// component=Input
import figma from "figma";
const instance = figma.selectedInstance;

const value = instance.getString("Value");
// Focus is an interaction state with no prop.
const state = instance.getEnum("State", {
  Placeholder: "placeholder",
  Filled: "filled",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});

const showsPlaceholder = state === "placeholder" || state === "disabled";

export default {
  example: figma.code`<Input${showsPlaceholder ? ` placeholder="${value}"` : ` defaultValue="${value}"`}${state === "disabled" ? " disabled" : ""}${state === "invalid" ? " aria-invalid" : ""} />`,
  imports: ['import { Input } from "@tarnpcp/lab-ds"'],
  id: "input",
  metadata: { nestable: true },
};
