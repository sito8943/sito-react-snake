import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../../views/Home";
import "../../i18n";

const renderWithRouter = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

describe("Home (smoke)", () => {
  it("renders without crashing", () => {
    const { container } = renderWithRouter();
    expect(container).toBeTruthy();
  });

  it("shows the game title", () => {
    renderWithRouter();
    expect(screen.getByText("Sito - ReactJs - Snake 🐍")).toBeInTheDocument();
  });

  it("shows the start link pointing to /game", () => {
    renderWithRouter();
    const link = screen.getByText("Comenzar");
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/game");
  });

  it("renders the logo image", () => {
    renderWithRouter();
    expect(screen.getByAltText("logo")).toBeInTheDocument();
  });
});
