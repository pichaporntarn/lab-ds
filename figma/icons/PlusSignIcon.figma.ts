// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=5-5
// source=node_modules/@hugeicons/core-free-icons
// component=PlusSignIcon
import figma from "figma";

export default {
  example: figma.code`<HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { PlusSignIcon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-plus-sign",
  metadata: { nestable: true },
};
