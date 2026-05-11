import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import {
  Icon,
  IconArrowLeft,
  IconBell,
  IconClose,
  IconHeart,
  IconHome,
  IconMore,
  IconPause,
  IconPlay,
  IconSearch,
  IconSettings,
  IconShare,
  IconUser,
  type IconColor,
  type IconSize,
} from "./Icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=2111-5743&m=dev",
    },
  },
  args: {
    name: "icon",
    size: "md",
    color: "black",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"] satisfies IconSize[],
      description: "아이콘 크기 — sm:16px / md:20px / lg:24px / xl:32px",
    },
    color: {
      control: "select",
      options: [
        "black",
        "white",
        "accent",
        "grey",
        "light-grey",
        "disabled",
        "success",
        "info",
        "warning",
        "error",
        "secondary",
      ] satisfies IconColor[],
      description: "아이콘 색상 (--icon-* 디자인 토큰)",
    },
    name: {
      control: "text",
      description: "SVG 스프라이트 id (내장 컴포넌트 사용 시 불필요)",
    },
    label: {
      control: "text",
      description: "접근성 레이블 (없으면 aria-hidden=true)",
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

// ─── 기본 ──────────────────────────────────────────────

export const Default: Story = {
  name: "기본 — Search (md, black)",
  render: (args) => <IconSearch {...args} />,
  args: {
    size: "md",
    color: "black",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole("presentation", { hidden: true });
    expect(svg).toBeInTheDocument();
    expect(svg.tagName.toLowerCase()).toBe("svg");
    expect(svg).toHaveAttribute("width", "20");
    expect(svg).toHaveAttribute("height", "20");
  },
};

// ─── 크기 variant ──────────────────────────────────────

export const SizeSm: Story = {
  name: "Size — sm (16px)",
  render: (args) => <IconSearch {...args} />,
  args: { size: "sm", color: "black" },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("width", "16");
    expect(svg).toHaveAttribute("height", "16");
  },
};

export const SizeMd: Story = {
  name: "Size — md (20px)",
  render: (args) => <IconSearch {...args} />,
  args: { size: "md", color: "black" },
};

export const SizeLg: Story = {
  name: "Size — lg (24px)",
  render: (args) => <IconSearch {...args} />,
  args: { size: "lg", color: "black" },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
  },
};

export const SizeXl: Story = {
  name: "Size — xl (32px)",
  render: (args) => <IconSearch {...args} />,
  args: { size: "xl", color: "black" },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveAttribute("height", "32");
  },
};

// ─── 색상 variant ──────────────────────────────────────

export const ColorBlack: Story = {
  name: "Color — black",
  render: (args) => <IconHeart {...args} />,
  args: { size: "lg", color: "black" },
};

export const ColorWhite: Story = {
  name: "Color — white",
  decorators: [
    (Story) => (
      <div
        style={{
          background: "var(--surface-black)",
          padding: "var(--spacing-xs)",
          display: "inline-block",
        }}
      >
        <Story />
      </div>
    ),
  ],
  render: (args) => <IconHeart {...args} />,
  args: { size: "lg", color: "white" },
};

export const ColorAccent: Story = {
  name: "Color — accent (brand green)",
  render: (args) => <IconHeart {...args} />,
  args: { size: "lg", color: "accent" },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("fill", "var(--icon-accent)");
  },
};

export const ColorGrey: Story = {
  name: "Color — grey",
  render: (args) => <IconMore {...args} />,
  args: { size: "lg", color: "grey" },
};

export const ColorLightGrey: Story = {
  name: "Color — light-grey",
  render: (args) => <IconMore {...args} />,
  args: { size: "lg", color: "light-grey" },
};

export const ColorDisabled: Story = {
  name: "Color — disabled",
  render: (args) => <IconPlay {...args} />,
  args: { size: "lg", color: "disabled" },
};

export const ColorSuccess: Story = {
  name: "Color — success",
  render: (args) => <IconBell {...args} />,
  args: { size: "lg", color: "success" },
};

export const ColorInfo: Story = {
  name: "Color — info",
  render: (args) => <IconBell {...args} />,
  args: { size: "lg", color: "info" },
};

export const ColorWarning: Story = {
  name: "Color — warning",
  render: (args) => <IconBell {...args} />,
  args: { size: "lg", color: "warning" },
};

export const ColorError: Story = {
  name: "Color — error",
  render: (args) => <IconBell {...args} />,
  args: { size: "lg", color: "error" },
};

export const ColorSecondary: Story = {
  name: "Color — secondary",
  render: (args) => <IconBell {...args} />,
  args: { size: "lg", color: "secondary" },
};

// ─── 내장 아이콘 갤러리 ────────────────────────────────

export const AllIcons: Story = {
  name: "갤러리 — 모든 내장 아이콘",
  render: () => {
    const icons = [
      { label: "Search", el: <IconSearch size="lg" color="black" /> },
      { label: "Home", el: <IconHome size="lg" color="black" /> },
      { label: "ArrowLeft", el: <IconArrowLeft size="lg" color="black" /> },
      { label: "Close", el: <IconClose size="lg" color="black" /> },
      { label: "More", el: <IconMore size="lg" color="black" /> },
      { label: "Heart", el: <IconHeart size="lg" color="accent" /> },
      { label: "Play", el: <IconPlay size="lg" color="black" /> },
      { label: "Pause", el: <IconPause size="lg" color="black" /> },
      { label: "Settings", el: <IconSettings size="lg" color="black" /> },
      { label: "User", el: <IconUser size="lg" color="black" /> },
      { label: "Bell", el: <IconBell size="lg" color="black" /> },
      { label: "Share", el: <IconShare size="lg" color="black" /> },
    ];

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "var(--spacing-xl)",
          padding: "var(--spacing-xl)",
        }}
      >
        {icons.map(({ label, el }) => (
          <div
            key={label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--spacing-xxs)",
            }}
          >
            {el}
            <span
              style={{
                fontFamily: "var(--font-family-1)",
                fontSize: "var(--font-size-10)",
                color: "var(--text-grey)",
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const svgs = canvasElement.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThan(0);
  },
};

// ─── 접근성 ────────────────────────────────────────────

export const WithLabel: Story = {
  name: "접근성 — aria-label 제공",
  render: () => <IconSearch size="lg" color="black" label="검색" />,
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("role", "img");
    expect(svg).toHaveAttribute("aria-label", "검색");
    expect(svg).not.toHaveAttribute("aria-hidden");
  },
};

export const AriaHidden: Story = {
  name: "접근성 — label 없으면 aria-hidden",
  render: () => <IconSearch size="lg" color="black" />,
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
  },
};
