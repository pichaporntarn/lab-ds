import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Progress, ProgressLabel, ProgressValue } from "@your-scope/lab-ds";
import { expect, within } from "storybook/test";

const meta = {
  title: "Components/Progress",
  component: Progress,
  subcomponents: { ProgressLabel, ProgressValue },
  tags: ["autodocs"],
  args: { value: 45, min: 0, max: 100 },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    min: { control: "number" },
    max: { control: "number" },
    format: { control: "object" },
    locale: { control: "text" },
    className: { control: "text" },
    children: { control: false },
    render: { control: false },
    getAriaValueText: { control: false },
  },
  render: (args) => (
    <Progress {...args} className="max-w-sm">
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Drag the `value` slider to move the bar. */
export const Playground: Story = {};

// ---------- Props ----------

export const Values: Story = {
  parameters: { controls: { include: [] } },
  render: () => (
    <div className="grid max-w-sm gap-6">
      {[0, 25, 50, 75, 100].map((value) => (
        <Progress key={value} value={value}>
          <ProgressLabel>{value === 100 ? "Done" : "Uploading"}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
    </div>
  ),
};

/** No visible label: give it an `aria-label`. */
export const WithoutLabel: Story = {
  render: (args) => <Progress {...args} aria-label="Upload progress" className="max-w-sm" />,
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole("progressbar", { name: "Upload progress" });
    await expect(bar).toHaveAttribute("aria-valuenow", "45");
  },
};

/** A custom range with text for screen readers, such as "3 of 5 files". */
export const StepsOfTotal: Story = {
  args: { value: 3, max: 5 },
  argTypes: { value: { control: { type: "range", min: 0, max: 5, step: 1 } } },
  render: (args) => (
    <Progress
      {...args}
      className="max-w-sm"
      getAriaValueText={(_, value) => `${value} of ${args.max} files`}
    >
      <ProgressLabel>Files uploaded</ProgressLabel>
      <span className="ml-auto text-sm text-muted-foreground tabular-nums">
        {args.value} / {args.max}
      </span>
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuetext", "3 of 5 files");
  },
};

// ---------- Behaviour ----------

/** A simulated upload. Press Start to watch the bar fill. */
export const SimulatedUpload: Story = {
  parameters: { controls: { include: [] } },
  render: function Render() {
    const [value, setValue] = React.useState(0);
    const [running, setRunning] = React.useState(false);
    React.useEffect(() => {
      if (!running) return;
      const timer = setInterval(() => {
        setValue((v) => {
          const next = Math.min(v + 5, 100);
          if (next === 100) setRunning(false);
          return next;
        });
      }, 150);
      return () => clearInterval(timer);
    }, [running]);
    return (
      <div className="grid max-w-sm gap-4">
        <Progress value={value}>
          <ProgressLabel>{value === 100 ? "Upload complete" : "Uploading photo.jpg"}</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Button
          variant="outline"
          className="w-fit"
          disabled={running}
          onClick={() => {
            setValue(0);
            setRunning(true);
          }}
        >
          {value === 0 ? "Start" : "Restart"}
        </Button>
      </div>
    );
  },
};

export const Accessibility: Story = {
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole("progressbar", { name: "Uploading" });
    await expect(bar).toHaveAttribute("aria-valuemin", "0");
    await expect(bar).toHaveAttribute("aria-valuemax", "100");
    await expect(bar).toHaveAttribute("aria-valuenow", "45");
  },
};
