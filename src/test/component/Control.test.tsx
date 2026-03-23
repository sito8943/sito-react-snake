import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import Control from "../../components/Control";

describe("Control", () => {
  const setup = () => {
    const handlers = {
      onUp: vi.fn(),
      onDown: vi.fn(),
      onLeft: vi.fn(),
      onRight: vi.fn(),
    };
    const { container } = render(<Control {...handlers} />);
    return { container, ...handlers };
  };

  it("renders four arrow buttons", () => {
    const { container } = setup();
    expect(container.querySelector(".fa-arrow-up")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-down")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-left")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-right")).toBeInTheDocument();
  });

  it("calls onUp when up arrow is clicked", () => {
    const handlers = setup();
    const upButton = document.querySelector(".fa-arrow-up") as HTMLElement;
    fireEvent.click(upButton);
    expect(handlers.onUp).toHaveBeenCalledOnce();
  });

  it("calls onDown when down arrow is clicked", () => {
    const handlers = setup();
    const downButton = document.querySelector(".fa-arrow-down") as HTMLElement;
    fireEvent.click(downButton);
    expect(handlers.onDown).toHaveBeenCalledOnce();
  });

  it("calls onLeft when left arrow is clicked", () => {
    const handlers = setup();
    const leftButton = document.querySelector(".fa-arrow-left") as HTMLElement;
    fireEvent.click(leftButton);
    expect(handlers.onLeft).toHaveBeenCalledOnce();
  });

  it("calls onRight when right arrow is clicked", () => {
    const handlers = setup();
    const rightButton = document.querySelector(
      ".fa-arrow-right",
    ) as HTMLElement;
    fireEvent.click(rightButton);
    expect(handlers.onRight).toHaveBeenCalledOnce();
  });
});
