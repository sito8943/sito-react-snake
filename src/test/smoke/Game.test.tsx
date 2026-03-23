import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Game from "../../views/Game";
import "../../i18n";

const renderWithRouter = () =>
  render(
    <MemoryRouter>
      <Game />
    </MemoryRouter>,
  );

describe("Game (smoke)", () => {
  it("renders without crashing", () => {
    const { container } = renderWithRouter();
    expect(container).toBeTruthy();
  });

  it("renders the game board container", () => {
    const { container } = renderWithRouter();
    expect(container.querySelector(".App")).toBeInTheDocument();
  });

  it("renders control buttons", () => {
    const { container } = renderWithRouter();
    expect(container.querySelector(".fa-arrow-up")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-down")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-left")).toBeInTheDocument();
    expect(container.querySelector(".fa-arrow-right")).toBeInTheDocument();
  });

  it("renders fab buttons", () => {
    const { container } = renderWithRouter();
    expect(container.querySelector(".fa-cog")).toBeInTheDocument();
    expect(container.querySelector(".fa-pause-circle")).toBeInTheDocument();
  });
});
