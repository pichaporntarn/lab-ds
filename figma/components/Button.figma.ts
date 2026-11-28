// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=6-722
// source=packages/ui/src/components/button/button.tsx
// component=Button
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", {
  default: "default",
  outline: "outline",
  secondary: "secondary",
  ghost: "ghost",
  destructive: "destructive",
  link: "link",
});
const size = instance.getEnum("Size", {
  xs: "xs",
  sm: "sm",
  default: "default",
  lg: "lg",
});
// Hover and Focus are interaction states with no prop.
const state = instance.getEnum("State", {
  Default: "default",
  Hover: "hover",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});

let startIcon;
if (instance.getBoolean("Icon start")) {
  const icon = instance.getInstanceSwap("Start icon");
  if (icon && icon.type === "INSTANCE") startIcon = icon.executeTemplate().example;
}
let endIcon;
if (instance.getBoolean("Icon end")) {
  const icon = instance.getInstanceSwap("End icon");
  if (icon && icon.type === "INSTANCE") endIcon = icon.executeTemplate().example;
}

export default {
  example: figma.code`<Button${variant !== "default" ? ` variant="${variant}"` : ""}${size !== "default" ? ` size="${size}"` : ""}${state === "disabled" ? " disabled" : ""}${state === "invalid" ? " aria-invalid" : ""}>
  ${startIcon ?? ""}${label}${endIcon ?? ""}
</Button>`,
  imports: ['import { Button } from "@tarnpcp/lab-ds"'],
  id: "button",
  metadata: { nestable: true },
};
