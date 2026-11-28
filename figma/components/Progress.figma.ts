// url=https://www.figma.com/design/bDLB7ejWUOgxOisXomMIow/Lab?node-id=27-424
// source=packages/ui/src/components/progress/progress.tsx
// component=Progress
import figma from "figma";
const instance = figma.selectedInstance;

const value = instance.getEnum("Value", {
  "0": "0",
  "25": "25",
  "50": "50",
  "75": "75",
  "100": "100",
});
const label = instance.getString("Label");
const showHeader = instance.getBoolean("Show header");

export default {
  example: showHeader
    ? figma.code`<Progress value={${value}}>
  <ProgressLabel>${label}</ProgressLabel>
  <ProgressValue />
</Progress>`
    : figma.code`<Progress value={${value}} aria-label="${label}" />`,
  imports: showHeader
    ? ['import { Progress, ProgressLabel, ProgressValue } from "@tarnpcp/lab-ds"']
    : ['import { Progress } from "@tarnpcp/lab-ds"'],
  id: "progress",
  metadata: { nestable: true },
};
