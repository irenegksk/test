import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Card } from "./Card";

describe("Card", () => {
  // ── 렌더링 기본 ─────────────────────────────────────────────

  it("제목과 부제목을 렌더링한다", () => {
    render(<Card cardTitle="밤편지" subtitle="IU (아이유)" />);
    expect(screen.getByText("밤편지")).toBeInTheDocument();
    expect(screen.getByText("IU (아이유)")).toBeInTheDocument();
  });

  it("imageSrc가 있으면 img를 렌더링한다", () => {
    render(
      <Card imageSrc="https://example.com/cover.jpg" imageAlt="앨범 커버" />
    );
    const img = screen.getByRole("img", { name: "앨범 커버" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/cover.jpg");
  });

  it("imageSrc가 없으면 플레이스홀더를 렌더링한다", () => {
    render(<Card cardTitle="테스트" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("No Image")).toBeInTheDocument();
  });

  it("배지 슬롯을 렌더링한다", () => {
    render(<Card cardTitle="테스트" badge={<span>NEW</span>} />);
    expect(screen.getByText("NEW")).toBeInTheDocument();
  });

  it("action 슬롯은 horizontal 레이아웃에서만 렌더링된다", () => {
    const { rerender } = render(
      <Card
        layout="horizontal"
        cardTitle="테스트"
        action={<button>더보기</button>}
      />
    );
    expect(screen.getByRole("button", { name: "더보기" })).toBeInTheDocument();

    rerender(
      <Card
        layout="vertical"
        cardTitle="테스트"
        action={<button>더보기</button>}
      />
    );
    expect(
      screen.queryByRole("button", { name: "더보기" })
    ).not.toBeInTheDocument();
  });

  // ── Size ─────────────────────────────────────────────────────

  it.each([["lg"], ["sm"]] as const)(
    "size=%s로 에러 없이 렌더링된다",
    (size: "lg" | "sm") => {
      render(<Card size={size} cardTitle="테스트" />);
      expect(screen.getByText("테스트")).toBeInTheDocument();
    }
  );

  // ── Layout ────────────────────────────────────────────────────

  it.each([["vertical"], ["horizontal"]] as const)(
    "layout=%s로 에러 없이 렌더링된다",
    (layout: "vertical" | "horizontal") => {
      render(<Card layout={layout} cardTitle="테스트" />);
      expect(screen.getByText("테스트")).toBeInTheDocument();
    }
  );

  // ── Clickable ─────────────────────────────────────────────────

  it("clickable=false이면 role='button'이 없다", () => {
    render(<Card cardTitle="테스트" clickable={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("clickable=true이면 role='button'이 있다", () => {
    render(<Card cardTitle="테스트" clickable />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("onClick이 있으면 클릭 시 호출된다", async () => {
    const onClick = vi.fn();
    render(<Card cardTitle="테스트" onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("clickable 카드는 Enter 키로 onClick을 호출한다", async () => {
    const onClick = vi.fn();
    render(<Card cardTitle="테스트" clickable onClick={onClick} />);
    const card = screen.getByRole("button");
    card.focus();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("clickable 카드는 Space 키로 onClick을 호출한다", async () => {
    const onClick = vi.fn();
    render(<Card cardTitle="테스트" clickable onClick={onClick} />);
    const card = screen.getByRole("button");
    card.focus();
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledOnce();
  });

  // ── 추가 HTML 속성 ────────────────────────────────────────────

  it("추가 HTML 속성을 전달한다", () => {
    render(<Card data-testid="my-card" cardTitle="테스트" />);
    expect(screen.getByTestId("my-card")).toBeInTheDocument();
  });

  it("className을 추가로 적용한다", () => {
    render(
      <Card data-testid="my-card" className="extra-class" cardTitle="테스트" />
    );
    expect(screen.getByTestId("my-card")).toHaveClass("extra-class");
  });
});
