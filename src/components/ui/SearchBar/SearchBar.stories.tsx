import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/?node-id=2083-5747";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "340px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    onSearch: fn(),
    onChange: fn(),
    placeholder: "지금 듣고 싶은 음악이 검색해주세요",
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── state=default (빈 입력) ────────────────────────────────

export const Default: Story = {
  args: { value: "" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toBeInTheDocument();
    await expect(input).toHaveValue("");
  },
};

// ── state=complete (값 입력됨) ─────────────────────────────

export const Complete: Story = {
  name: "Complete (입력값 있음)",
  args: { value: "아이유 좋은날" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toHaveValue("아이유 좋은날");
  },
};

// ── 타이핑 인터랙션 ────────────────────────────────────────

export const Typing: Story = {
  args: { value: "" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await userEvent.click(input);
    await userEvent.type(input, "멜론");
    await expect(args.onChange).toHaveBeenCalled();
  },
};

// ── Enter 키 검색 ──────────────────────────────────────────

export const EnterSearch: Story = {
  args: { value: "BTS Dynamite" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await userEvent.click(input);
    await userEvent.keyboard("{Enter}");
    await expect(args.onSearch).toHaveBeenCalledOnce();
  },
};

// ── 아이콘 버튼 검색 ───────────────────────────────────────

export const IconSearch: Story = {
  args: { value: "NewJeans Hype Boy" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "검색" });
    await userEvent.click(btn);
    await expect(args.onSearch).toHaveBeenCalledOnce();
  },
};

// ── 전체 상태 비교 ─────────────────────────────────────────

export const AllStates: Story = {
  name: "전체 상태",
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-md)",
        width: "340px",
      }}
    >
      <SearchBar
        {...args}
        value=""
        placeholder="지금 듣고 싶은 음악이 검색해주세요"
      />
      <SearchBar {...args} value="아이유 좋은날" />
    </div>
  ),
};
