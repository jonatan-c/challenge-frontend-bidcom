import { ProductCard } from "@/ui/molecules/ProductCard";
import { cn } from "@/ui/lib/cn";
import type { Product } from "@/domain/product/product.entity";

type ProductGridProps = {
  products: Product[];
  className?: string;
};

export const ProductGrid = ({ products, className }: ProductGridProps) => (
  <ul
    className={cn(
      "grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
      className,
    )}
  >
    {products.map((product, index) => (
      <li key={product.id} className="flex">
        <ProductCard
          product={product}
          priority={index < 4}
          className="w-full"
        />
      </li>
    ))}
  </ul>
);
