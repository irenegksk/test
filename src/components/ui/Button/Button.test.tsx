import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: "Click me" })
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Click
      </Button>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies disabled attribute", () => {
    render(<Button disabled>Click</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it.each([["lg"], ["md"], ["sm"]] as const)(
    "renders size=%s without error",
    (size) => {
      render(<Button size={size}>Button</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    }
  );

  it.each([["filled"], ["outline"]] as const)(
    "renders variant=%s without error",
    (variant) => {
      render(<Button variant={variant}>Button</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    }
  );

  it("forwards extra HTML attributes", () => {
    render(<Button data-testid="my-btn">Button</Button>);
    expect(screen.getByTestId("my-btn")).toBeInTheDocument();
  });
});
