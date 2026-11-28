// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=23-456
// source=packages/ui/src/components/avatar/avatar.tsx
// component=AvatarGroupCount
import figma from "figma";
const instance = figma.selectedInstance;

// Size has no prop: AvatarGroupCount sizes itself from the avatars in its group.
const count = instance.getString("Count");

export default {
  example: figma.code`<AvatarGroupCount>${count}</AvatarGroupCount>`,
  imports: ['import { AvatarGroupCount } from "@tarnpcp/lab-ds"'],
  id: "avatar-group-count",
  metadata: { nestable: true },
};
