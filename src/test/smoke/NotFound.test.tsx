import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "../../views/NotFound";
import "../../i18n";

const renderWithRouter = () =>
  render(
    <MemoryRouter>
      <NotFound />
    </MemoryRouter>,
  );

describe("NotFound (smoke)", () => {
  it("renders without crashing", () => {
    const { container } = renderWithRouter();
    expect(container).toBeTruthy();
  });

  it("shows the 404 title", () => {
    renderWithRouter();
    expect(screen.getByText("Ups! 404")).toBeInTheDocument();
  });

  it("shows the description", () => {
    renderWithRouter();
    expect(
      screen.getByText("Al parecer la página que buscas no existe"),
    ).toBeInTheDocument();
  });

  it("shows a link back to the game", () => {
    renderWithRouter();
    const link = screen.getByText("Volver al juego");
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/game");
  });
});
