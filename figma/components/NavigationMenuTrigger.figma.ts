// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=41-25
// source=packages/ui/src/components/navigation-menu/navigation-menu.tsx
// component=NavigationMenuTrigger
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
// Hover, Open and Focus are runtime states with no prop.
const state = instance.getEnum("State", {
  Default: "default",
  Hover: "hover",
  Open: "open",
  Focus: "focus",
  Disabled: "disabled",
});

export default {
  example: figma.code`<NavigationMenuTrigger${state === "disabled" ? " disabled" : ""}>${label}</NavigationMenuTrigger>`,
  imports: ['import { NavigationMenuTrigger } from "@tarnpcp/lab-ds"'],
  id: "navigation-menu-trigger",
  // Read by the Navigation Menu template to place the panel under the open trigger.
  metadata: { nestable: true, props: { kind: "trigger", open: state === "open" } },
};
