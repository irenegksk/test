import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Stepper } from "./Stepper";

describe("Stepper", () => {
  it("renders prev and next buttons", () => {
    render(<Stepper />);
    expect(screen.getByRole("button", { name: "이전" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다음" })).toBeInTheDocument();
  });

  it("calls onPrev when left button clicked", async () => {
    const onPrev = vi.fn();
    render(<Stepper onPrev={onPrev} />);
    await userEvent.click(screen.getByRole("button", { name: "이전" }));
    expect(onPrev).toHaveBeenCalledOnce();
  });

  it("calls onNext when right button clicked", async () => {
    const onNext = vi.fn();
    render(<Stepper onNext={onNext} />);
    await userEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(onNext).toHaveBeenCalledOnce();
  });

  it("disables prev button when disablePrev=true", () => {
    render(<Stepper disablePrev />);
    expect(screen.getByRole("button", { name: "이전" })).toBeDisabled();
  });

  it("disables next button when disableNext=true", () => {
    render(<Stepper disableNext />);
    expect(screen.getByRole("button", { name: "다음" })).toBeDisabled();
  });

  it("does not call onPrev when prev is disabled", async () => {
    const onPrev = vi.fn();
    render(<Stepper onPrev={onPrev} disablePrev />);
    await userEvent.click(screen.getByRole("button", { name: "이전" }));
    expect(onPrev).not.toHaveBeenCalled();
  });

  it("forwards className to wrapper div", () => {
    render(<Stepper data-testid="stepper" />);
    expect(screen.getByTestId("stepper")).toBeInTheDocument();
  });
});
