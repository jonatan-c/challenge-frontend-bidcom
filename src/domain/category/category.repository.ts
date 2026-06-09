import type { Category } from "./category.entity";

export interface ICategoryRepository {
  list(): Promise<Category[]>;
}
