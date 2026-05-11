import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/?node-id=2001-8153";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  argTypes: {
    width: { control: "number" },
    alt: { control: "text" },
  },
  args: {
    width: 130,
    alt: "Melon",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img", { name: "Melon" });
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute("alt", "Melon");
  },
};

export const Small: Story = {
  args: { width: 80 },
};

export const Large: Story = {
  args: { width: 200 },
};

export const DarkBackground: Story = {
  parameters: {
    backgrounds: { default: "dark" },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          background: "var(--surface-black)",
          padding: "var(--spacing-xl)",
          borderRadius: "var(--radius-sm)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};
