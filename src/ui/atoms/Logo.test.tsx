import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...rest
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

describe("Logo", () => {
  it("renders a link pointing to /", () => {
    render(<Logo />);
    const link = screen.getByRole("link", {
      name: /Ir a la página principal de Bidcom/i,
    });
    expect(link).toHaveAttribute("href", "/");
  });

  it("merges a custom className with the default classes", () => {
    render(<Logo className="custom-class" />);
    const link = screen.getByRole("link");
    expect(link.className).toContain("custom-class");
    expect(link.className).toContain("inline-flex");
  });
});
