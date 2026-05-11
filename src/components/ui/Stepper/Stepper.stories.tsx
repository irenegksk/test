import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Stepper } from "./Stepper";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/?node-id=2083-5753";

const meta = {
  title: "UI/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  argTypes: {
    disablePrev: { control: "boolean" },
    disableNext: { control: "boolean" },
    onPrev: { action: "prev clicked" },
    onNext: { action: "next clicked" },
  },
  args: {
    onPrev: fn(),
    onNext: fn(),
    disablePrev: false,
    disableNext: false,
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const prevBtn = canvas.getByRole("button", { name: "이전" });
    const nextBtn = canvas.getByRole("button", { name: "다음" });

    await expect(prevBtn).toBeInTheDocument();
    await expect(nextBtn).toBeInTheDocument();

    await userEvent.click(prevBtn);
    await expect(args.onPrev).toHaveBeenCalledOnce();

    await userEvent.click(nextBtn);
    await expect(args.onNext).toHaveBeenCalledOnce();
  },
};

export const DisabledPrev: Story = {
  args: { disablePrev: true },
};

export const DisabledNext: Story = {
  args: { disableNext: true },
};

export const BothDisabled: Story = {
  args: { disablePrev: true, disableNext: true },
};

export const AllVariants: Story = {
  name: "전체 상태",
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-lg)",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--spacing-md)",
        }}
      >
        <span
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            width: 80,
          }}
        >
          Default
        </span>
        <Stepper {...args} />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--spacing-md)",
        }}
      >
        <span
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            width: 80,
          }}
        >
          Prev disabled
        </span>
        <Stepper {...args} disablePrev />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--spacing-md)",
        }}
      >
        <span
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            width: 80,
          }}
        >
          Next disabled
        </span>
        <Stepper {...args} disableNext />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--spacing-md)",
        }}
      >
        <span
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            width: 80,
          }}
        >
          Both disabled
        </span>
        <Stepper {...args} disablePrev disableNext />
      </div>
    </div>
  ),
};
