import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import Loading from "../../components/Loading";

describe("Loading", () => {
  it("renders the spinner icon", () => {
    const { container } = render(<Loading visible={true} />);
    const icon = container.querySelector(".fa-refresh.rotate");
    expect(icon).toBeInTheDocument();
  });

  it("renders without crashing when visible", () => {
    const { container } = render(<Loading visible={true} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("renders without crashing when not visible", () => {
    const { container } = render(<Loading visible={false} />);
    expect(container.firstChild).toBeTruthy();
  });
});
