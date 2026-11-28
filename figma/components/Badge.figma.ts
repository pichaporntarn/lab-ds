// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=24-436
// source=packages/ui/src/components/badge/badge.tsx
// component=Badge
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", {
  default: "default",
  secondary: "secondary",
  destructive: "destructive",
  success: "success",
  outline: "outline",
  ghost: "ghost",
  link: "link",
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
  example: figma.code`<Badge${variant !== "default" ? ` variant="${variant}"` : ""}>
  ${startIcon ?? ""}${label}${endIcon ?? ""}
</Badge>`,
  imports: ['import { Badge } from "@tarnpcp/lab-ds"'],
  id: "badge",
  metadata: { nestable: true },
};
