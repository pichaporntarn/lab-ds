// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=29-466
// source=packages/ui/src/components/select/select.tsx
// component=SelectContent
import figma from "figma";
const instance = figma.selectedInstance;

// Each "Select Group N" frame becomes a <SelectGroup> of its label and items.
const group = (name) => {
  const nodes = instance.findConnectedInstances(() => true, { path: [name] });
  const at = (i) => {
    const n = nodes[i];
    return n && n.type === "INSTANCE"
      ? figma.code`
    ${n.executeTemplate().example}`
      : "";
  };
  return nodes.length
    ? figma.code`
  <SelectGroup>${at(0)}${at(1)}${at(2)}${at(3)}${at(4)}${at(5)}${at(6)}${at(7)}
  </SelectGroup>`
    : "";
};

const separator = instance.findConnectedInstance("select-separator");
const separatorCode =
  separator && separator.type === "INSTANCE"
    ? figma.code`
  ${separator.executeTemplate().example}`
    : "";

export default {
  example: figma.code`<SelectContent>${group("Select Group 1")}${separatorCode}${group("Select Group 2")}
</SelectContent>`,
  imports: ['import { SelectContent, SelectGroup } from "@tarnpcp/lab-ds"'],
  id: "select-content",
  metadata: { nestable: true },
};
