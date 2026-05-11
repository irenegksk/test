import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders with default alt text", () => {
    render(<Logo />);
    expect(screen.getByRole("img", { name: "Melon" })).toBeInTheDocument();
  });

  it("accepts custom alt text", () => {
    render(<Logo alt="멜론 로고" />);
    expect(screen.getByRole("img", { name: "멜론 로고" })).toBeInTheDocument();
  });

  it("renders with default width 130", () => {
    render(<Logo />);
    expect(screen.getByRole("img")).toHaveAttribute("width", "130");
  });

  it("accepts custom width", () => {
    render(<Logo width={80} />);
    expect(screen.getByRole("img")).toHaveAttribute("width", "80");
  });

  it("forwards extra HTML attributes", () => {
    render(<Logo data-testid="melon-logo" />);
    expect(screen.getByTestId("melon-logo")).toBeInTheDocument();
  });
});
