import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductGridSkeleton } from "./ProductGridSkeleton";

describe("ProductGridSkeleton", () => {
  it("renders 8 skeleton items by default", () => {
    render(<ProductGridSkeleton />);
    expect(screen.getAllByRole("listitem", { hidden: true })).toHaveLength(8);
  });

  it("renders the requested number of skeleton items", () => {
    render(<ProductGridSkeleton count={3} />);
    expect(screen.getAllByRole("listitem", { hidden: true })).toHaveLength(3);
  });

  it("renders zero items when count is 0", () => {
    render(<ProductGridSkeleton count={0} />);
    expect(screen.queryAllByRole("listitem", { hidden: true })).toHaveLength(0);
  });

  it("hides the list from assistive tech via aria-hidden", () => {
    const { container } = render(<ProductGridSkeleton count={1} />);
    const ul = container.querySelector("ul");
    expect(ul).toHaveAttribute("aria-hidden");
  });
});
