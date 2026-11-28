// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=29-461
// source=packages/ui/src/components/select/select.tsx
// component=SelectItem
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");
// Focused and Selected come from Base UI at runtime (highlight, current value).
const state = instance.getEnum("State", {
  Default: "default",
  Focused: "focused",
  Selected: "selected",
  Disabled: "disabled",
});
const value = text
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

export default {
  example: figma.code`<SelectItem value="${value}"${state === "disabled" ? " disabled" : ""}>${text}</SelectItem>`,
  imports: ['import { SelectItem } from "@tarnpcp/lab-ds"'],
  id: "select-item",
  metadata: { nestable: true },
};
