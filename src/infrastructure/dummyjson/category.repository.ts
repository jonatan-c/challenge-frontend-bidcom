import type { ICategoryRepository } from "@/domain/category/category.repository";
import type { Category } from "@/domain/category/category.entity";
import { DummyJsonHttpClient } from "./http-client";
import { dummyCategoryListSchema } from "./schemas";

export class DummyJsonCategoryRepository implements ICategoryRepository {
  constructor(private readonly http = new DummyJsonHttpClient()) {}

  async list(): Promise<Category[]> {
    const raw = await this.http.getJson<unknown>("/products/categories");
    const parsed = dummyCategoryListSchema.parse(raw);
    return parsed.map((c) => ({ slug: c.slug, name: c.name }));
  }
}
