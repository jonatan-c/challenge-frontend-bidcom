import { CategoryLink } from "@/ui/molecules/CategoryLink";
import type { Category } from "@/domain/category/category.entity";

type EmptyStateProps = {
  categories: Category[];
};

export const EmptyState = ({ categories }: EmptyStateProps) => (
  <section
    aria-live="polite"
    className="flex flex-col items-center gap-6 py-12 text-center"
  >
    <p className="max-w-md text-base text-[var(--color-foreground-muted)]">
      No se encontró ningún producto. Te recomendamos buscar estas categorías
    </p>
    <ul className="flex flex-wrap justify-center gap-2">
      {categories.map((category) => (
        <li key={category.slug}>
          <CategoryLink category={category} />
        </li>
      ))}
    </ul>
  </section>
);
