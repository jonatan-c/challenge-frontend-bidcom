import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductGrid } from "./ProductGrid";
import type { Product } from "@/domain/product/product.entity";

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

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

const makeProduct = (id: number, sku: string, title: string): Product => ({
  id,
  sku,
  title,
  price: id * 10,
  thumbnail: `https://cdn.dummyjson.com/${id}.png`,
  category: "beauty",
});

describe("ProductGrid", () => {
  it("renders one list item per product", () => {
    const products = [
      makeProduct(1, "A", "Alpha"),
      makeProduct(2, "B", "Beta"),
      makeProduct(3, "C", "Gamma"),
    ];
    render(<ProductGrid products={products} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
    expect(screen.getByText("Gamma")).toBeInTheDocument();
  });

  it("renders an empty list when no products are provided", () => {
    render(<ProductGrid products={[]} />);
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("merges a custom className with the default grid classes", () => {
    const { container } = render(
      <ProductGrid products={[]} className="custom-class" />,
    );
    const ul = container.querySelector("ul");
    expect(ul?.className).toContain("custom-class");
    expect(ul?.className).toContain("grid");
  });
});
