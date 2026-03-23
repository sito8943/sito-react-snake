import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import FabButtons from "../../components/FabButtons";

describe("FabButtons", () => {
  const setup = () => {
    const handlers = {
      onPause: vi.fn(),
      onSidebarOpen: vi.fn(),
    };
    const { container } = render(<FabButtons {...handlers} />);
    return { container, handlers };
  };

  it("renders settings and pause buttons", () => {
    const { container } = setup();
    expect(container.querySelector(".fa-cog")).toBeInTheDocument();
    expect(container.querySelector(".fa-pause-circle")).toBeInTheDocument();
  });

  it("calls onSidebarOpen when cog is clicked", () => {
    const { container, handlers } = setup();
    const cog = container.querySelector(".fa-cog") as HTMLElement;
    fireEvent.click(cog);
    expect(handlers.onSidebarOpen).toHaveBeenCalledOnce();
  });

  it("calls onPause and toggles icon when pause is clicked", () => {
    const { container, handlers } = setup();
    const pauseBtn = container.querySelector(".fa-pause-circle") as HTMLElement;
    fireEvent.click(pauseBtn);
    expect(handlers.onPause).toHaveBeenCalledOnce();
    // After click, icon should switch to play
    expect(container.querySelector(".fa-play-circle")).toBeInTheDocument();
  });
});
