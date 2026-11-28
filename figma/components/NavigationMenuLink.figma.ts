// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=41-41
// source=packages/ui/src/components/navigation-menu/navigation-menu.tsx
// component=NavigationMenuLink
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
// Style=Trigger is a top-level link with the trigger look; Style=Panel sits inside NavigationMenuContent.
const style = instance.getEnum("Style", { Trigger: "trigger", Panel: "panel" });
// Hover is a runtime state; Active maps to the `active` prop (aria-current="page").
const state = instance.getEnum("State", { Default: "default", Hover: "hover", Active: "active" });

const href = `/${title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "")}`;
const active = state === "active" ? " active" : "";

const example =
  style === "trigger"
    ? figma.code`<NavigationMenuLink href="${href}" className="ui-navigation-menu-trigger"${active}>
  ${title}
</NavigationMenuLink>`
    : showDescription
      ? figma.code`<NavigationMenuLink href="${href}" className="flex-col items-start gap-1"${active}>
  <span className="font-medium">${title}</span>
  <span className="text-muted-foreground">${description}</span>
</NavigationMenuLink>`
      : figma.code`<NavigationMenuLink href="${href}"${active}>${title}</NavigationMenuLink>`;

export default {
  example,
  imports: ['import { NavigationMenuLink } from "@tarnpcp/lab-ds"'],
  id: "navigation-menu-link",
  metadata: { nestable: true, props: { kind: "link" } },
};
