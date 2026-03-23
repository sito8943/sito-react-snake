import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../../App";
import "../../i18n";

describe("App (smoke)", () => {
  it("renders without crashing", () => {
    const { container } = render(<App />);
    expect(container).toBeTruthy();
  });

  it("renders Home page at root route", () => {
    render(<App />);
    expect(screen.getByText("Sito - ReactJs - Snake 🐍")).toBeInTheDocument();
  });

  it("renders the start link", () => {
    render(<App />);
    expect(screen.getByText("Comenzar")).toBeInTheDocument();
  });
});
