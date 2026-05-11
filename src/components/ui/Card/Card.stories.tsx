import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "@storybook/test";
import type { ReactNode } from "react";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=50-12357";

const SAMPLE_IMAGE = "https://placehold.co/223x148/00cd3c/ffffff?text=Album";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  argTypes: {
    layout: { control: "radio", options: ["vertical", "horizontal"] },
    clickable: { control: "boolean" },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    cardTitle: { control: "text" },
    subtitle: { control: "text" },
    badge: { control: "text" },
  },
  args: {
    layout: "vertical",
    imageSrc: SAMPLE_IMAGE,
    imageAlt: "앨범 커버",
    cardTitle: "곡 제목",
    subtitle: "아티스트명",
    badge: "멜론TV",
    clickable: false,
  },
  decorators: [
    (Story: () => ReactNode) => <div style={{ width: "223px" }}>{Story()}</div>,
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── 기본 ─────────────────────────────────────────────────────

export const Default: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img", { name: "앨범 커버" });
    await expect(img).toBeInTheDocument();
  },
};

// ── Vertical ──────────────────────────────────────────────────

export const Vertical: Story = {
  name: "Vertical",
  args: {
    layout: "vertical",
    imageSrc: SAMPLE_IMAGE,
    cardTitle: "밤편지",
    subtitle: "IU (아이유)",
    badge: "멜론TV",
  },
};

// ── Horizontal ────────────────────────────────────────────────

export const Horizontal: Story = {
  name: "Horizontal",
  args: {
    layout: "horizontal",
    imageSrc: SAMPLE_IMAGE,
    cardTitle: "밤편지",
    subtitle: "IU (아이유)",
    badge: "멜론TV",
  },
  decorators: [
    (Story: () => ReactNode) => <div style={{ width: "340px" }}>{Story()}</div>,
  ],
};

// ── No Image ─────────────────────────────────────────────────

export const NoImage: Story = {
  name: "No Image",
  args: {
    layout: "vertical",
    imageSrc: undefined,
    cardTitle: "밤편지",
    subtitle: "IU (아이유)",
    badge: "멜론TV",
  },
};

// ── Clickable ─────────────────────────────────────────────────

export const Clickable: Story = {
  name: "Clickable",
  args: {
    layout: "vertical",
    imageSrc: SAMPLE_IMAGE,
    cardTitle: "클릭 가능한 카드",
    subtitle: "hover/active 인터랙션 확인",
    badge: "멜론TV",
    clickable: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");
    await expect(card).toBeInTheDocument();
    await userEvent.hover(card);
    await userEvent.click(card);
  },
};

// ── Horizontal / With Action ──────────────────────────────────

export const HorizontalWithAction: Story = {
  name: "Horizontal / With Action",
  args: {
    layout: "horizontal",
    imageSrc: SAMPLE_IMAGE,
    cardTitle: "밤편지",
    subtitle: "IU (아이유)",
    badge: "멜론TV",
    action: (
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "24px",
          height: "24px",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: "var(--icon-grey)",
          fontSize: "var(--font-size-17)",
        }}
        aria-label="더보기"
      >
        ⋮
      </button>
    ),
  },
  decorators: [
    (Story: () => ReactNode) => <div style={{ width: "340px" }}>{Story()}</div>,
  ],
};

// ── 전체 조합 그리드 ──────────────────────────────────────────

export const AllVariants: Story = {
  name: "전체 조합",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xl)",
        width: "100%",
      }}
    >
      {/* Vertical */}
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            marginBottom: "var(--spacing-sm)",
            fontFamily: "var(--font-family-1)",
          }}
        >
          Vertical
        </p>
        <div
          style={{
            display: "flex",
            gap: "var(--spacing-md)",
            alignItems: "flex-start",
          }}
        >
          <div style={{ width: "223px" }}>
            <Card
              layout="vertical"
              imageSrc={SAMPLE_IMAGE}
              cardTitle="밤편지"
              subtitle="IU (아이유)"
              badge="멜론TV"
            />
          </div>
          <div style={{ width: "223px" }}>
            <Card
              layout="vertical"
              imageSrc={undefined}
              cardTitle="No Image 카드"
              subtitle="IU (아이유)"
              badge="멜론TV"
            />
          </div>
          <div style={{ width: "223px" }}>
            <Card
              layout="vertical"
              imageSrc={SAMPLE_IMAGE}
              cardTitle="클릭 가능"
              subtitle="hover/active 확인"
              badge="멜론TV"
              clickable
            />
          </div>
        </div>
      </div>

      {/* Horizontal */}
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            marginBottom: "var(--spacing-sm)",
            fontFamily: "var(--font-family-1)",
          }}
        >
          Horizontal
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-xs)",
          }}
        >
          <div style={{ width: "340px" }}>
            <Card
              layout="horizontal"
              imageSrc={SAMPLE_IMAGE}
              cardTitle="밤편지"
              subtitle="IU (아이유)"
              badge="멜론TV"
            />
          </div>
          <div style={{ width: "340px" }}>
            <Card
              layout="horizontal"
              imageSrc={SAMPLE_IMAGE}
              cardTitle="긴 제목이 잘리는지 확인하기 위한 매우 긴 제목입니다"
              subtitle="아티스트명"
              badge="멜론TV"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  decorators: [
    (Story: () => ReactNode) => (
      <div style={{ width: "640px", padding: "var(--spacing-xl)" }}>
        {Story()}
      </div>
    ),
  ],
};
