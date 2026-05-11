import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Fragment, useState } from "react";
import { TabGroup, TabItem, TabList, TabPanel } from "./Tab";

const FIGMA_URL =
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=2-11161";

const withMinWidth: Decorator = (Story) => (
  <div style={{ minWidth: "320px" }}>
    <Story />
  </div>
);

const meta = {
  title: "UI/Tab",
  component: TabGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
  },
  decorators: [withMinWidth],
  args: { children: <Fragment /> },
} satisfies Meta<typeof TabGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Lg (기본) ─────────────────────────────────────────────────
// active = 초록(--text-accent) + 초록 underline 2px
// inactive = --text-grey, bold 700

export const LgDefault: Story = {
  name: "Lg — 기본 (active=초록)",
  render: () => (
    <TabGroup defaultValue="tab1" size="lg">
      <TabList aria-label="lg 탭">
        <TabItem value="tab1">전체</TabItem>
        <TabItem value="tab2">음악</TabItem>
        <TabItem value="tab3">아티스트</TabItem>
        <TabItem value="tab4" disabled>
          동영상
        </TabItem>
      </TabList>
      <TabPanel value="tab1">전체 콘텐츠</TabPanel>
      <TabPanel value="tab2">음악 콘텐츠</TabPanel>
      <TabPanel value="tab3">아티스트 콘텐츠</TabPanel>
      <TabPanel value="tab4">동영상 콘텐츠</TabPanel>
    </TabGroup>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[1]).toHaveAttribute("aria-selected", "false");
    await expect(tabs[3]).toBeDisabled();

    // 두 번째 탭 클릭 → active 전환
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("음악 콘텐츠")).toBeVisible();
  },
};

export const LgWithIcon: Story = {
  name: "Lg — 아이콘 포함",
  render: () => (
    <TabGroup defaultValue="home" size="lg">
      <TabList aria-label="아이콘 포함 lg 탭">
        <TabItem value="home" icon="home">
          홈
        </TabItem>
        <TabItem value="search" icon="search">
          검색
        </TabItem>
        <TabItem value="bell" icon="bell">
          알림
        </TabItem>
        <TabItem value="settings" icon="settings" disabled>
          설정
        </TabItem>
      </TabList>
      <TabPanel value="home">홈 콘텐츠</TabPanel>
      <TabPanel value="search">검색 콘텐츠</TabPanel>
      <TabPanel value="bell">알림 콘텐츠</TabPanel>
      <TabPanel value="settings">설정 콘텐츠</TabPanel>
    </TabGroup>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("검색 콘텐츠")).toBeVisible();
  },
};

// ── Sm ────────────────────────────────────────────────────────
// active = --text-primary-black(검정) + 회색 underline 1px
// 탭 사이 | 구분선

export const SmDefault: Story = {
  name: "Sm — 구분선 + active=검정",
  render: () => (
    <TabGroup defaultValue="menu1" size="sm">
      <TabList aria-label="sm 탭">
        <TabItem value="menu1">menu</TabItem>
        <TabItem value="menu2">menu</TabItem>
        <TabItem value="menu3">menu</TabItem>
      </TabList>
      <TabPanel value="menu1">menu1 콘텐츠</TabPanel>
      <TabPanel value="menu2">menu2 콘텐츠</TabPanel>
      <TabPanel value="menu3">menu3 콘텐츠</TabPanel>
    </TabGroup>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tabs[2]);
    await expect(tabs[2]).toHaveAttribute("aria-selected", "true");
  },
};

// ── Md ────────────────────────────────────────────────────────
// active = --text-accent(초록), 구분선 있음, 아이콘 지원

export const MdDefault: Story = {
  name: "Md — 구분선 + active=초록 (메뉴형)",
  render: () => (
    <TabGroup defaultValue="label1" size="md">
      <TabList aria-label="md 탭">
        <TabItem value="label1" icon="play">
          Label
        </TabItem>
        <TabItem value="label2">Label</TabItem>
        <TabItem value="label3">Label</TabItem>
        <TabItem value="label4" disabled>
          Label
        </TabItem>
      </TabList>
      <TabPanel value="label1">Label1 콘텐츠</TabPanel>
      <TabPanel value="label2">Label2 콘텐츠</TabPanel>
      <TabPanel value="label3">Label3 콘텐츠</TabPanel>
      <TabPanel value="label4">Label4 콘텐츠</TabPanel>
    </TabGroup>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[3]).toBeDisabled();
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  },
};

// ── 전체 사이즈 비교 ──────────────────────────────────────────

export const AllSizes: Story = {
  name: "전체 사이즈 비교 (lg / md / sm)",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
      }}
    >
      <div>
        <p
          style={{
            margin: "0 0 var(--spacing-xs)",
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
          }}
        >
          Lg — active 초록 underline 2px
        </p>
        <TabGroup defaultValue="tab1" size="lg">
          <TabList aria-label="lg 전체">
            <TabItem value="tab1">전체</TabItem>
            <TabItem value="tab2">음악</TabItem>
            <TabItem value="tab3" disabled>
              동영상
            </TabItem>
          </TabList>
          <TabPanel value="tab1">전체</TabPanel>
          <TabPanel value="tab2">음악</TabPanel>
          <TabPanel value="tab3">동영상</TabPanel>
        </TabGroup>
      </div>
      <div>
        <p
          style={{
            margin: "0 0 var(--spacing-xs)",
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
          }}
        >
          Md — active 초록 텍스트 + 구분선
        </p>
        <TabGroup defaultValue="label1" size="md">
          <TabList aria-label="md 전체">
            <TabItem value="label1" icon="play">
              Label
            </TabItem>
            <TabItem value="label2">Label</TabItem>
            <TabItem value="label3" disabled>
              Label
            </TabItem>
          </TabList>
          <TabPanel value="label1">Label1</TabPanel>
          <TabPanel value="label2">Label2</TabPanel>
          <TabPanel value="label3">Label3</TabPanel>
        </TabGroup>
      </div>
      <div>
        <p
          style={{
            margin: "0 0 var(--spacing-xs)",
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
          }}
        >
          Sm — active 검정 underline 1px + 구분선
        </p>
        <TabGroup defaultValue="menu1" size="sm">
          <TabList aria-label="sm 전체">
            <TabItem value="menu1">menu</TabItem>
            <TabItem value="menu2">menu</TabItem>
            <TabItem value="menu3" disabled>
              menu
            </TabItem>
          </TabList>
          <TabPanel value="menu1">menu1</TabPanel>
          <TabPanel value="menu2">menu2</TabPanel>
          <TabPanel value="menu3">menu3</TabPanel>
        </TabGroup>
      </div>
    </div>
  ),
};

// ── 제어 모드 ─────────────────────────────────────────────────

export const Controlled: Story = {
  name: "제어 모드",
  render: function ControlledExample() {
    const [active, setActive] = useState("tab2");
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-md)",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
          }}
        >
          현재 선택: {active}
        </p>
        <TabGroup value={active} onChange={setActive} size="lg">
          <TabList aria-label="제어 모드">
            <TabItem value="tab1">탭 1</TabItem>
            <TabItem value="tab2">탭 2</TabItem>
            <TabItem value="tab3">탭 3</TabItem>
          </TabList>
          <TabPanel value="tab1">탭 1 콘텐츠</TabPanel>
          <TabPanel value="tab2">탭 2 콘텐츠</TabPanel>
          <TabPanel value="tab3">탭 3 콘텐츠</TabPanel>
        </TabGroup>
      </div>
    );
  },
};

// ── 키보드 탐색 ───────────────────────────────────────────────

export const KeyboardNavigation: Story = {
  name: "키보드 탐색",
  render: () => (
    <TabGroup defaultValue="tab1" size="lg">
      <TabList aria-label="키보드 탐색">
        <TabItem value="tab1">탭 1</TabItem>
        <TabItem value="tab2">탭 2</TabItem>
        <TabItem value="tab3">탭 3</TabItem>
      </TabList>
      <TabPanel value="tab1">탭 1 콘텐츠</TabPanel>
      <TabPanel value="tab2">탭 2 콘텐츠</TabPanel>
      <TabPanel value="tab3">탭 3 콘텐츠</TabPanel>
    </TabGroup>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    tabs[0].focus();
    await expect(tabs[0]).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect(tabs[1]).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect(tabs[2]).toHaveFocus();

    await userEvent.keyboard("{Home}");
    await expect(tabs[0]).toHaveFocus();

    await userEvent.keyboard("{End}");
    await expect(tabs[2]).toHaveFocus();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(tabs[1]).toHaveFocus();
  },
};
