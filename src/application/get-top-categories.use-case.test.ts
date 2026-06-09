import { describe, expect, it } from "vitest";
import { GetTopCategoriesUseCase } from "./get-top-categories.use-case";
import type { Category } from "@/domain/category/category.entity";
import type { ICategoryRepository } from "@/domain/category/category.repository";

const makeRepo = (categories: Category[]): ICategoryRepository => ({
  list: async () => categories,
});

describe("GetTopCategoriesUseCase", () => {
  it("returns the first 5 categories by default", async () => {
    const repo = makeRepo(
      Array.from({ length: 10 }, (_, i) => ({
        slug: `slug-${i}`,
        name: `name-${i}`,
      })),
    );

    const result = await new GetTopCategoriesUseCase(repo).execute();

    expect(result).toHaveLength(5);
    expect(result[0].slug).toBe("slug-0");
  });

  it("returns fewer when repository has less than the limit", async () => {
    const repo = makeRepo([
      { slug: "a", name: "A" },
      { slug: "b", name: "B" },
    ]);

    const result = await new GetTopCategoriesUseCase(repo).execute();

    expect(result).toHaveLength(2);
  });
});
