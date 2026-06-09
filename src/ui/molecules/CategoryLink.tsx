import Link from "next/link";
import { cn } from "@/ui/lib/cn";
import type { Category } from "@/domain/category/category.entity";

type CategoryLinkProps = {
  category: Category;
  className?: string;
};

export const CategoryLink = ({ category, className }: CategoryLinkProps) => (
  <Link
    href={`/search?s=${encodeURIComponent(category.slug)}`}
    className={cn(
      "inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-2 text-sm font-medium text-foreground transition hover:bg-brand hover:text-brand-foreground focus:outline-none focus:ring-2 focus:ring-accent",
      className,
    )}
  >
    {category.name}
  </Link>
);
