import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("renders search input", () => {
    render(<SearchBar />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });

  it("renders search button", () => {
    render(<SearchBar />);
    expect(screen.getByRole("button", { name: "검색" })).toBeInTheDocument();
  });

  it("shows placeholder text", () => {
    render(<SearchBar placeholder="검색어를 입력하세요" />);
    expect(
      screen.getByPlaceholderText("검색어를 입력하세요")
    ).toBeInTheDocument();
  });

  it("displays controlled value", () => {
    render(<SearchBar value="아이유" onChange={vi.fn()} />);
    expect(screen.getByRole("searchbox")).toHaveValue("아이유");
  });

  it("calls onChange when typing", async () => {
    const onChange = vi.fn();
    render(<SearchBar value="" onChange={onChange} />);
    await userEvent.type(screen.getByRole("searchbox"), "멜론");
    expect(onChange).toHaveBeenCalled();
  });

  it("calls onSearch when Enter key pressed", async () => {
    const onSearch = vi.fn();
    render(<SearchBar value="BTS" onSearch={onSearch} />);
    await userEvent.click(screen.getByRole("searchbox"));
    await userEvent.keyboard("{Enter}");
    expect(onSearch).toHaveBeenCalledOnce();
  });

  it("calls onSearch when search button clicked", async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    await userEvent.click(screen.getByRole("button", { name: "검색" }));
    expect(onSearch).toHaveBeenCalledOnce();
  });
});
