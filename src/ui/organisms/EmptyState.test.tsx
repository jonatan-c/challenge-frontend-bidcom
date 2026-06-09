import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "./EmptyState";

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

describe("EmptyState", () => {
  it("shows the legend and links the categories to /search", () => {
    render(
      <EmptyState
        categories={[
          { slug: "beauty", name: "Beauty" },
          { slug: "fragrances", name: "Fragrances" },
        ]}
      />,
    );

    expect(
      screen.getByText(
        /No se encontró ningún producto\. Te recomendamos buscar estas categorías/i,
      ),
    ).toBeInTheDocument();

    const beauty = screen.getByRole("link", { name: "Beauty" });
    expect(beauty).toHaveAttribute("href", "/search?s=beauty");
  });
});
