// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=23-556
// source=packages/ui/src/components/avatar/avatar.tsx
// component=AvatarGroup
import figma from "figma";
const instance = figma.selectedInstance;

// Size is carried by each child Avatar instance, so it needs no mapping here.
const children = instance.findConnectedInstances(() => true);
const child = (i) => {
  const c = children[i];
  return c && c.type === "INSTANCE"
    ? figma.code`
  ${c.executeTemplate().example}`
    : "";
};

export default {
  example: figma.code`<AvatarGroup>${child(0)}${child(1)}${child(2)}${child(3)}${child(4)}${child(5)}
</AvatarGroup>`,
  imports: ['import { AvatarGroup } from "@tarnpcp/lab-ds"'],
  id: "avatar-group",
  metadata: { nestable: true },
};
