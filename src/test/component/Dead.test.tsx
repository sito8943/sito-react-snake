import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Dead from "../../components/Dead";
import "../../i18n";

describe("Dead", () => {
  it("renders translated title and description", () => {
    render(<Dead visible={true} onRetry={vi.fn()} />);
    expect(screen.getByText("Oh! No")).toBeInTheDocument();
    expect(screen.getByText("Has perdido")).toBeInTheDocument();
  });

  it("renders retry button with translated text", () => {
    render(<Dead visible={true} onRetry={vi.fn()} />);
    expect(screen.getByText("Reintentar")).toBeInTheDocument();
  });

  it("calls onRetry when button is clicked", () => {
    const onRetry = vi.fn();
    render(<Dead visible={true} onRetry={onRetry} />);
    fireEvent.click(screen.getByText("Reintentar"));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("renders the title with red class", () => {
    render(<Dead visible={true} onRetry={vi.fn()} />);
    const title = screen.getByText("Oh! No");
    expect(title).toHaveClass("red");
  });
});
