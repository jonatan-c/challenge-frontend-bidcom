import type { IProductRepository } from "@/domain/product/product.repository";
import type {
  Product,
  ProductSearchResult,
  SearchProductsQuery,
} from "@/domain/product/product.entity";
import { DummyJsonHttpClient } from "./http-client";
import { dummyProductSearchSchema, type DummyProduct } from "./schemas";

const PRODUCT_FIELDS = "id,sku,title,price,thumbnail,category";

const toProduct = (raw: DummyProduct): Product => ({
  id: raw.id,
  sku: raw.sku,
  title: raw.title,
  price: raw.price,
  thumbnail: raw.thumbnail,
  category: raw.category,
});

export class DummyJsonProductRepository implements IProductRepository {
  constructor(private readonly http = new DummyJsonHttpClient()) {}

  async search(query: SearchProductsQuery): Promise<ProductSearchResult> {
    const params = new URLSearchParams({
      q: query.q,
      limit: String(query.limit),
      select: PRODUCT_FIELDS,
    });
    const raw = await this.http.getJson<unknown>(
      `/products/search?${params.toString()}`,
    );
    const parsed = dummyProductSearchSchema.parse(raw);
    return {
      products: parsed.products.map(toProduct),
      total: parsed.total,
    };
  }

  async findBySku(sku: string): Promise<Product | null> {
    const params = new URLSearchParams({
      limit: "0",
      select: PRODUCT_FIELDS,
    });
    const raw = await this.http.getJson<unknown>(
      `/products?${params.toString()}`,
    );
    
    const parsed = dummyProductSearchSchema.parse(raw);
    const match = parsed.products.find((p) => p.sku === sku);
    return match ? toProduct(match) : null;
  }

  async findByCategory(
    slug: string,
    limit: number,
  ): Promise<ProductSearchResult> {
    const params = new URLSearchParams({
      limit: String(limit),
      select: PRODUCT_FIELDS,
    });
    const raw = await this.http.getJson<unknown>(
      `/products/category/${encodeURIComponent(slug)}?${params.toString()}`,
    );
    const parsed = dummyProductSearchSchema.parse(raw);
    return {
      products: parsed.products.map(toProduct),
      total: parsed.total,
    };
  }
}
