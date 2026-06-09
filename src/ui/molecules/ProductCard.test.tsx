import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductCard } from "./ProductCard";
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

const product: Product = {
  id: 1,
  sku: "ABC-123",
  title: "Mascara Pro",
  price: 12.99,
  thumbnail: "https://cdn.dummyjson.com/x.png",
  category: "beauty",
};

describe("ProductCard", () => {
  it("renders the title, price and image", () => {
    render(<ProductCard product={product} />);
    expect(screen.getByText("Mascara Pro")).toBeInTheDocument();
    expect(screen.getByText(/12\.99/)).toBeInTheDocument();
    expect(screen.getByAltText("Mascara Pro")).toBeInTheDocument();
  });

  it("links to /product/$sku with the encoded sku", () => {
    render(<ProductCard product={{ ...product, sku: "AB C/1" }} />);
    const link = screen.getByRole("link", {
      name: /Ver producto Mascara Pro/i,
    });
    expect(link).toHaveAttribute("href", "/product/AB%20C%2F1");
  });
});
