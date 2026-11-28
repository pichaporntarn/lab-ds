// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=6-1083
// source=packages/ui/src/components/button/button.tsx
// component=Button
import figma from "figma";
const instance = figma.selectedInstance;

const variant = instance.getEnum("Variant", {
  default: "default",
  outline: "outline",
  secondary: "secondary",
  ghost: "ghost",
  destructive: "destructive",
  link: "link",
});
const size = instance.getEnum("Size", {
  "icon-xs": "icon-xs",
  "icon-sm": "icon-sm",
  icon: "icon",
  "icon-lg": "icon-lg",
});
const state = instance.getEnum("State", {
  Default: "default",
  Hover: "hover",
  Focus: "focus",
  Disabled: "disabled",
  Invalid: "invalid",
});

let iconCode;
const icon = instance.getInstanceSwap("Icon");
if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;

export default {
  example: figma.code`<Button${variant !== "default" ? ` variant="${variant}"` : ""} size="${size}" aria-label="TODO: describe action"${state === "disabled" ? " disabled" : ""}${state === "invalid" ? " aria-invalid" : ""}>
  ${iconCode ?? ""}
</Button>`,
  imports: ['import { Button } from "@tarnpcp/lab-ds"'],
  id: "button-icon",
  metadata: { nestable: true },
};
