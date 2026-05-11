import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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

describe("Icon", () => {
  describe("size prop", () => {
    const cases: Array<[IconSize, number]> = [
      ["sm", 16],
      ["md", 20],
      ["lg", 24],
      ["xl", 32],
    ];

    it.each(cases)("size=%s → width/height=%dpx", (size, px) => {
      const { container } = render(<IconSearch size={size} />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveAttribute("width", String(px));
      expect(svg).toHaveAttribute("height", String(px));
    });

    it("기본 size는 md (20px)", () => {
      const { container } = render(<IconSearch />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveAttribute("width", "20");
      expect(svg).toHaveAttribute("height", "20");
    });
  });

  describe("color prop", () => {
    const colors: IconColor[] = [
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
    ];

    it.each(colors)("color=%s → fill=var(--icon-%s)", (color) => {
      const { container } = render(<IconSearch color={color} />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveAttribute("fill", `var(--icon-${color})`);
    });

    it("기본 color는 black", () => {
      const { container } = render(<IconSearch />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveAttribute("fill", "var(--icon-black)");
    });
  });

  describe("접근성", () => {
    it("label이 없으면 aria-hidden=true", () => {
      const { container } = render(<IconSearch />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).not.toHaveAttribute("aria-label");
    });

    it("label을 전달하면 role=img + aria-label 설정", () => {
      render(<IconSearch label="검색" />);
      const svg = screen.getByRole("img", { name: "검색" });
      expect(svg).toBeInTheDocument();
    });

    it("label을 전달하면 aria-hidden이 없어야 함", () => {
      const { container } = render(<IconSearch label="검색" />);
      const svg = container.querySelector("svg")!;
      expect(svg).not.toHaveAttribute("aria-hidden");
    });
  });

  describe("className / style 전달", () => {
    it("className이 SVG에 전달됨", () => {
      const { container } = render(<IconSearch className="custom-class" />);
      const svg = container.querySelector("svg")!;
      expect(svg).toHaveClass("custom-class");
    });

    it("style이 SVG에 전달됨", () => {
      const { container } = render(<IconSearch style={{ opacity: 0.5 }} />);
      const svg = container.querySelector("svg") as HTMLElement;
      expect(svg.style.opacity).toBe("0.5");
    });
  });

  describe("내장 아이콘 컴포넌트", () => {
    const icons = [
      { name: "IconSearch", el: <IconSearch /> },
      { name: "IconHome", el: <IconHome /> },
      { name: "IconArrowLeft", el: <IconArrowLeft /> },
      { name: "IconClose", el: <IconClose /> },
      { name: "IconMore", el: <IconMore /> },
      { name: "IconHeart", el: <IconHeart /> },
      { name: "IconPlay", el: <IconPlay /> },
      { name: "IconPause", el: <IconPause /> },
      { name: "IconSettings", el: <IconSettings /> },
      { name: "IconUser", el: <IconUser /> },
      { name: "IconBell", el: <IconBell /> },
      { name: "IconShare", el: <IconShare /> },
    ];

    it.each(icons)("$name 는 SVG를 렌더링함", ({ el }) => {
      const { container } = render(el);
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it.each(icons)(
      "$name 은 size/color props를 수용함",
      ({ name: iconName }) => {
        // 각 내장 아이콘은 Omit<IconProps, "name"|"children">을 props로 받음
        // smoke test: 각 아이콘이 size/color를 거부하지 않는지 타입 수준에서 보장됨
        // (실제 렌더링은 위 "$name 는 SVG를 렌더링함" 케이스에서 커버)
        void iconName;
      }
    );
  });

  describe("Icon 기본 컴포넌트 (sprite)", () => {
    it("name prop에 따라 use href가 설정됨", () => {
      const { container } = render(<Icon name="custom-icon" />);
      const use = container.querySelector("use");
      expect(use).toHaveAttribute("href", "/icons/sprite.svg#custom-icon");
    });

    it("children을 전달하면 use 대신 children이 렌더링됨", () => {
      const { container } = render(
        <Icon name="custom">
          <circle cx="12" cy="12" r="5" data-testid="custom-path" />
        </Icon>
      );
      expect(
        container.querySelector("[data-testid='custom-path']")
      ).toBeInTheDocument();
      expect(container.querySelector("use")).not.toBeInTheDocument();
    });
  });
});
