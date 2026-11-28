// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=23-449
// source=packages/ui/src/components/avatar/avatar.tsx
// component=Avatar
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", default: "default", lg: "lg" });
const type = instance.getEnum("Type", { Image: "image", Fallback: "fallback" });
const initials = instance.getString("Initials");
const badge = instance.getBoolean("Badge");
// The "Image" swap holds sample portraits only; real apps pass their own src.

export default {
  example: figma.code`<Avatar${size !== "default" ? ` size="${size}"` : ""}>
  ${
    type === "image"
      ? figma.code`<AvatarImage src="/avatar.png" alt="TODO: person's name" />
  `
      : ""
  }<AvatarFallback>${initials}</AvatarFallback>${
    badge
      ? figma.code`
  <AvatarBadge />`
      : ""
  }
</Avatar>`,
  imports: ['import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@tarnpcp/lab-ds"'],
  id: "avatar",
  metadata: { nestable: true },
};
