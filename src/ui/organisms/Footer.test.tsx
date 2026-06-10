import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the copyright text", () => {
    render(<Footer />);
    expect(screen.getByText(/© 2026 Bidcom/i)).toBeInTheDocument();
  });

  it("renders a link to DummyJSON opening in a new tab safely", () => {
    render(<Footer />);
    const link = screen.getByRole("link", { name: /DummyJSON/i });
    expect(link).toHaveAttribute("href", "https://dummyjson.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
