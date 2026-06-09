import {
  getTopCategoriesUseCase,
  searchProductsUseCase,
} from "@/infrastructure/composition-root";
import { ProductGrid } from "@/ui/organisms/ProductGrid";
import { EmptyState } from "@/ui/organisms/EmptyState";

type SearchResultsProps = {
  query: string;
};

export const SearchResults = async ({ query }: SearchResultsProps) => {

  "use cache";
  const { products } = await searchProductsUseCase.execute({ q: query });

  if (products.length > 0) {
    return <ProductGrid products={products} />;
  }

  const categories = await getTopCategoriesUseCase.execute();
  return <EmptyState categories={categories} />;
};
