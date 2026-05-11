import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TabGroup, TabItem, TabList, TabPanel } from "./Tab";

// ── 헬퍼 ──────────────────────────────────────────────────────

function renderTabs(defaultValue = "tab1") {
  return render(
    <TabGroup defaultValue={defaultValue}>
      <TabList aria-label="테스트 탭">
        <TabItem value="tab1">탭 1</TabItem>
        <TabItem value="tab2">탭 2</TabItem>
        <TabItem value="tab3" disabled>
          탭 3
        </TabItem>
      </TabList>
      <TabPanel value="tab1">패널 1</TabPanel>
      <TabPanel value="tab2">패널 2</TabPanel>
      <TabPanel value="tab3">패널 3</TabPanel>
    </TabGroup>
  );
}

// ── 렌더링 ─────────────────────────────────────────────────────

describe("Tab — 렌더링", () => {
  it("tablist와 탭 버튼들을 렌더링한다", () => {
    renderTabs();
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(3);
  });

  it("defaultValue에 해당하는 탭이 aria-selected=true이다", () => {
    renderTabs("tab1");
    expect(screen.getByRole("tab", { name: "탭 1" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: "탭 2" })).toHaveAttribute(
      "aria-selected",
      "false"
    );
  });

  it("활성 탭에 해당하는 패널만 표시된다", () => {
    renderTabs("tab1");
    expect(screen.getByText("패널 1")).toBeVisible();
    expect(screen.queryByText("패널 2")).not.toBeInTheDocument();
  });

  it("tabpanel이 올바른 aria-labelledby를 가진다", () => {
    renderTabs("tab1");
    const panel = screen.getByRole("tabpanel");
    const labelId = panel.getAttribute("aria-labelledby");
    expect(labelId).toBeTruthy();
    const labelEl = document.getElementById(labelId!);
    expect(labelEl).toHaveTextContent("탭 1");
  });
});

// ── 클릭 상호작용 ──────────────────────────────────────────────

describe("Tab — 클릭 상호작용", () => {
  it("탭 클릭 시 해당 탭이 활성화된다", async () => {
    renderTabs("tab1");
    await userEvent.click(screen.getByRole("tab", { name: "탭 2" }));
    expect(screen.getByRole("tab", { name: "탭 2" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: "탭 1" })).toHaveAttribute(
      "aria-selected",
      "false"
    );
  });

  it("탭 클릭 시 해당 패널 내용이 표시된다", async () => {
    renderTabs("tab1");
    await userEvent.click(screen.getByRole("tab", { name: "탭 2" }));
    expect(screen.getByText("패널 2")).toBeVisible();
    expect(screen.queryByText("패널 1")).not.toBeInTheDocument();
  });

  it("disabled 탭은 클릭해도 활성화되지 않는다", async () => {
    renderTabs("tab1");
    await userEvent.click(screen.getByRole("tab", { name: "탭 3" }));
    expect(screen.getByRole("tab", { name: "탭 1" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: "탭 3" })).toHaveAttribute(
      "aria-selected",
      "false"
    );
  });
});

// ── Disabled 상태 ──────────────────────────────────────────────

describe("Tab — Disabled 상태", () => {
  it("disabled 탭에 disabled 속성이 적용된다", () => {
    renderTabs();
    expect(screen.getByRole("tab", { name: "탭 3" })).toBeDisabled();
  });

  it("활성 탭은 tabIndex=0, 비활성 탭은 tabIndex=-1이다", () => {
    renderTabs("tab1");
    expect(screen.getByRole("tab", { name: "탭 1" })).toHaveAttribute(
      "tabindex",
      "0"
    );
    expect(screen.getByRole("tab", { name: "탭 2" })).toHaveAttribute(
      "tabindex",
      "-1"
    );
  });
});

// ── 제어 모드 ──────────────────────────────────────────────────

describe("Tab — 제어 모드", () => {
  it("value prop으로 활성 탭을 제어할 수 있다", () => {
    render(
      <TabGroup value="tab2">
        <TabList aria-label="제어 모드">
          <TabItem value="tab1">탭 1</TabItem>
          <TabItem value="tab2">탭 2</TabItem>
        </TabList>
        <TabPanel value="tab1">패널 1</TabPanel>
        <TabPanel value="tab2">패널 2</TabPanel>
      </TabGroup>
    );
    expect(screen.getByRole("tab", { name: "탭 2" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByText("패널 2")).toBeVisible();
  });

  it("onChange 콜백이 탭 클릭 시 호출된다", async () => {
    const onChange = vi.fn();
    render(
      <TabGroup value="tab1" onChange={onChange}>
        <TabList aria-label="onChange 테스트">
          <TabItem value="tab1">탭 1</TabItem>
          <TabItem value="tab2">탭 2</TabItem>
        </TabList>
        <TabPanel value="tab1">패널 1</TabPanel>
        <TabPanel value="tab2">패널 2</TabPanel>
      </TabGroup>
    );
    await userEvent.click(screen.getByRole("tab", { name: "탭 2" }));
    expect(onChange).toHaveBeenCalledWith("tab2");
  });
});

// ── 키보드 탐색 ────────────────────────────────────────────────

describe("Tab — 키보드 탐색", () => {
  it("ArrowRight로 다음 탭으로 포커스 이동한다", async () => {
    renderTabs("tab1");
    const tab1 = screen.getByRole("tab", { name: "탭 1" });
    const tab2 = screen.getByRole("tab", { name: "탭 2" });
    tab1.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(tab2).toHaveFocus();
  });

  it("ArrowLeft로 이전 탭으로 포커스 이동한다", async () => {
    renderTabs("tab2");
    const tab1 = screen.getByRole("tab", { name: "탭 1" });
    const tab2 = screen.getByRole("tab", { name: "탭 2" });
    tab2.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(tab1).toHaveFocus();
  });

  it("Home 키로 첫 번째 탭으로 포커스 이동한다", async () => {
    renderTabs("tab1");
    const tab1 = screen.getByRole("tab", { name: "탭 1" });
    const tab2 = screen.getByRole("tab", { name: "탭 2" });
    tab2.focus();
    await userEvent.keyboard("{Home}");
    expect(tab1).toHaveFocus();
  });

  it("마지막 탭에서 ArrowRight 시 첫 번째 탭으로 순환한다", async () => {
    renderTabs("tab1");
    // tab3는 disabled이므로 마지막 활성 탭은 tab2
    const tab1 = screen.getByRole("tab", { name: "탭 1" });
    const tab2 = screen.getByRole("tab", { name: "탭 2" });
    tab2.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(tab1).toHaveFocus();
  });
});

// ── 아이콘 탭 ─────────────────────────────────────────────────

describe("Tab — 아이콘", () => {
  it("icon prop 전달 시 SVG 아이콘이 렌더링된다", () => {
    render(
      <TabGroup defaultValue="search">
        <TabList aria-label="아이콘 탭">
          <TabItem value="search" icon="search">
            검색
          </TabItem>
          <TabItem value="home" icon="home">
            홈
          </TabItem>
        </TabList>
        <TabPanel value="search">검색 패널</TabPanel>
        <TabPanel value="home">홈 패널</TabPanel>
      </TabGroup>
    );
    // 탭 버튼 내부에 svg 요소가 렌더링됨
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0].querySelector("svg")).toBeInTheDocument();
    expect(tabs[1].querySelector("svg")).toBeInTheDocument();
  });

  it("icon prop 없이도 탭이 정상 렌더링된다", () => {
    render(
      <TabGroup defaultValue="tab1">
        <TabList aria-label="아이콘 없는 탭">
          <TabItem value="tab1">탭 1</TabItem>
        </TabList>
        <TabPanel value="tab1">패널 1</TabPanel>
      </TabGroup>
    );
    const tab = screen.getByRole("tab", { name: "탭 1" });
    expect(tab.querySelector("svg")).not.toBeInTheDocument();
  });

  it("disabled 아이콘 탭이 disabled 속성을 가진다", () => {
    render(
      <TabGroup defaultValue="active">
        <TabList aria-label="disabled 아이콘 탭">
          <TabItem value="active" icon="play">
            활성
          </TabItem>
          <TabItem value="off" icon="bell" disabled>
            비활성
          </TabItem>
        </TabList>
        <TabPanel value="active">활성 패널</TabPanel>
        <TabPanel value="off">비활성 패널</TabPanel>
      </TabGroup>
    );
    expect(screen.getByRole("tab", { name: "비활성" })).toBeDisabled();
  });
});

// ── useTabContext 에러 ─────────────────────────────────────────

describe("Tab — 컨텍스트 에러", () => {
  it("TabGroup 없이 TabItem을 사용하면 에러를 던진다", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    expect(() =>
      render(
        <TabList aria-label="orphan">
          <TabItem value="x">탭</TabItem>
        </TabList>
      )
    ).toThrow("Tab 컴포넌트는 반드시 TabList 안에서 사용해야 합니다.");
    consoleError.mockRestore();
  });
});
