// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=41-52
// source=packages/ui/src/components/navigation-menu/navigation-menu.tsx
// component=NavigationMenu
import figma from "figma";
const instance = figma.selectedInstance;

const showPanel = instance.getBoolean("Show panel");

// The designed panel goes under the open trigger (or the first trigger when none is open).
const panel = instance.findConnectedInstance("navigation-menu-content");
const panelCode =
  panel && panel.type === "INSTANCE"
    ? panel.executeTemplate().example
    : figma.code`<NavigationMenuContent>{/* links */}</NavigationMenuContent>`;

const items = instance
  .findConnectedInstances(() => true, { path: ["List"] })
  .filter((n) => n.type === "INSTANCE")
  .map((n) => n.executeTemplate());
const panelIndex = Math.max(
  0,
  items.findIndex((t) => t.metadata?.props?.open),
);

const item = (i) => {
  const t = items[i];
  if (!t) return "";
  if (t.metadata?.props?.kind !== "trigger") {
    return figma.code`
    <NavigationMenuItem>
      ${t.example}
    </NavigationMenuItem>`;
  }
  const content =
    i === panelIndex && showPanel
      ? panelCode
      : figma.code`<NavigationMenuContent>{/* links */}</NavigationMenuContent>`;
  return figma.code`
    <NavigationMenuItem>
      ${t.example}
      ${content}
    </NavigationMenuItem>`;
};

export default {
  example: figma.code`<NavigationMenu aria-label="Main">
  <NavigationMenuList>${item(0)}${item(1)}${item(2)}${item(3)}${item(4)}${item(5)}${item(6)}${item(7)}
  </NavigationMenuList>
</NavigationMenu>`,
  imports: [
    'import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@tarnpcp/lab-ds"',
  ],
  id: "navigation-menu",
  metadata: { nestable: false },
};
