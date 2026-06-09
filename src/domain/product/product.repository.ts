import type {
  Product,
  ProductSearchResult,
  SearchProductsQuery,
} from "./product.entity";

export interface IProductRepository {
  search(query: SearchProductsQuery): Promise<ProductSearchResult>;
  findBySku(sku: string): Promise<Product | null>;
  findByCategory(slug: string, limit: number): Promise<ProductSearchResult>;
}
