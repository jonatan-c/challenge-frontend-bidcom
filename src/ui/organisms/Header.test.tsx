import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./Header";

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

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe("Header", () => {
  it("renders the logo as a link to the home page", () => {
    render(<Header />);
    const link = screen.getByRole("link", {
      name: /Ir a la página principal de Bidcom/i,
    });
    expect(link).toHaveAttribute("href", "/");
  });

  it("renders the search bar inside the header", () => {
    render(<Header />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });

  it("renders inside a <header> banner landmark", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
