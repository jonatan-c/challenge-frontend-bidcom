import type { IProductRepository } from "@/domain/product/product.repository";
import type { ICategoryRepository } from "@/domain/category/category.repository";
import type {
  ProductSearchResult,
  SearchProductsQuery,
} from "@/domain/product/product.entity";

export const DEFAULT_SEARCH_LIMIT = 20;

export class SearchProductsUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(
    query: Partial<SearchProductsQuery> = {},
  ): Promise<ProductSearchResult> {
    const limit = query.limit ?? DEFAULT_SEARCH_LIMIT;
    const q = (query.q ?? "").trim();

    if (!q) {
      return this.productRepository.search({ q, limit });
    }

    const categories = await this.categoryRepository.list();
    const categoryMatch = categories.find(
      (c) => c.slug.toLowerCase() === q.toLowerCase(),
    );

    if (categoryMatch) {
      return this.productRepository.findByCategory(categoryMatch.slug, limit);
    }

    return this.productRepository.search({ q, limit });
  }
}
