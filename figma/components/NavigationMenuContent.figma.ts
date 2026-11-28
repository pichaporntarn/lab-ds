// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=41-42
// source=packages/ui/src/components/navigation-menu/navigation-menu.tsx
// component=NavigationMenuContent
import figma from "figma";
const instance = figma.selectedInstance;

// Each Navigation Menu Link instance in the panel becomes a list item.
const links = instance.findConnectedInstances(() => true);
const at = (i) => {
  const n = links[i];
  return n && n.type === "INSTANCE"
    ? figma.code`
    <li>
      ${n.executeTemplate().example}
    </li>`
    : "";
};

export default {
  example: figma.code`<NavigationMenuContent>
  <ul className="grid w-80 gap-1">${at(0)}${at(1)}${at(2)}${at(3)}${at(4)}${at(5)}${at(6)}${at(7)}
  </ul>
</NavigationMenuContent>`,
  imports: ['import { NavigationMenuContent } from "@tarnpcp/lab-ds"'],
  id: "navigation-menu-content",
  metadata: { nestable: true },
};
