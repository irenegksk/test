import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/?node-id=2119-10611";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  argTypes: {
    size: { control: "radio", options: ["lg", "md", "sm"] },
    variant: { control: "radio", options: ["filled", "outline"] },
    disabled: { control: "boolean" },
  },
  args: {
    children: "Button",
    size: "lg",
    variant: "filled",
    disabled: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── 기본 ─────────────────────────────────────────────────────

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toBeInTheDocument();
    await expect(button).not.toBeDisabled();
    await userEvent.click(button);
  },
};

// ── Variant ──────────────────────────────────────────────────

export const Filled: Story = {
  args: { variant: "filled", size: "lg" },
};

export const Outline: Story = {
  args: { variant: "outline", size: "lg" },
};

// ── Size ─────────────────────────────────────────────────────

export const Large: Story = {
  args: { size: "lg" },
};

export const Medium: Story = {
  args: { size: "md" },
};

export const Small: Story = {
  args: { size: "sm" },
};

// ── Disabled ─────────────────────────────────────────────────

export const FilledDisabled: Story = {
  args: { variant: "filled", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
  },
};

export const OutlineDisabled: Story = {
  args: { variant: "outline", disabled: true },
};

// ── 전체 조합 그리드 ──────────────────────────────────────────

export const AllVariants: Story = {
  name: "전체 조합",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-lg)",
      }}
    >
      {(["lg", "md", "sm"] as const).map((size) => (
        <div
          key={size}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-md)",
          }}
        >
          <Button size={size} variant="filled">
            Button
          </Button>
          <Button size={size} variant="filled" disabled>
            Button
          </Button>
          <Button size={size} variant="outline">
            Button
          </Button>
          <Button size={size} variant="outline" disabled>
            Button
          </Button>
        </div>
      ))}
    </div>
  ),
};
