import Link from "next/link";
import { ProductImage } from "@/ui/atoms/ProductImage";
import { Price } from "@/ui/atoms/Price";
import { cn } from "@/ui/lib/cn";
import type { Product } from "@/domain/product/product.entity";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  className?: string;
};

export const ProductCard = ({
  product,
  priority,
  className,
}: ProductCardProps) => (
  <Link
    href={`/product/${encodeURIComponent(product.sku)}`}
    aria-label={`Ver producto ${product.title}`}
    className={cn(
      "group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent",
      className,
    )}
  >
    <ProductImage
      src={product.thumbnail}
      alt={product.title}
      priority={priority}
    />
    <div className="flex flex-col gap-2 p-4">
      <h3 className="line-clamp-2 text-sm font-medium text-foreground">
        {product.title}
      </h3>
      <Price value={product.price} className="text-base" />
    </div>
  </Link>
);
