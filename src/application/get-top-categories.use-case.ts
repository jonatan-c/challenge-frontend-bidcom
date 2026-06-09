import type { ICategoryRepository } from "@/domain/category/category.repository";
import type { Category } from "@/domain/category/category.entity";

export const DEFAULT_TOP_CATEGORIES = 5;

export class GetTopCategoriesUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(limit = DEFAULT_TOP_CATEGORIES): Promise<Category[]> {
    const categories = await this.repository.list();
    return categories.slice(0, limit);
  }
}
