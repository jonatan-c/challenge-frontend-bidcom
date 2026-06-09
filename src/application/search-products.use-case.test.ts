import { describe, expect, it, vi } from "vitest";
import { SearchProductsUseCase } from "./search-products.use-case";
import type { IProductRepository } from "@/domain/product/product.repository";
import type { ICategoryRepository } from "@/domain/category/category.repository";
import type { Category } from "@/domain/category/category.entity";

const makeProductRepo = (): IProductRepository => ({
  search: vi.fn().mockResolvedValue({ products: [], total: 0 }),
  findBySku: vi.fn().mockResolvedValue(null),
  findByCategory: vi.fn().mockResolvedValue({ products: [], total: 0 }),
});

const makeCategoryRepo = (categories: Category[] = []): ICategoryRepository => ({
  list: vi.fn().mockResolvedValue(categories),
});

describe("SearchProductsUseCase", () => {
  it("calls search with empty query and default limit when no input is given", async () => {
    const products = makeProductRepo();
    const categories = makeCategoryRepo();
    const useCase = new SearchProductsUseCase(products, categories);

    await useCase.execute();

    expect(products.search).toHaveBeenCalledWith({ q: "", limit: 20 });
    expect(categories.list).not.toHaveBeenCalled();
  });

  it("trims the query and forwards to search by text", async () => {
    const products = makeProductRepo();
    const categories = makeCategoryRepo([{ slug: "beauty", name: "Beauty" }]);
    const useCase = new SearchProductsUseCase(products, categories);

    await useCase.execute({ q: "  laptop  " });

    expect(products.search).toHaveBeenCalledWith({ q: "laptop", limit: 20 });
    expect(products.findByCategory).not.toHaveBeenCalled();
  });

  it("routes to findByCategory when the term matches a known category slug", async () => {
    const products = makeProductRepo();
    const categories = makeCategoryRepo([
      { slug: "beauty", name: "Beauty" },
      { slug: "fragrances", name: "Fragrances" },
    ]);
    const useCase = new SearchProductsUseCase(products, categories);

    await useCase.execute({ q: "fragrances" });

    expect(products.findByCategory).toHaveBeenCalledWith("fragrances", 20);
    expect(products.search).not.toHaveBeenCalled();
  });

  it("matches category slug case-insensitively", async () => {
    const products = makeProductRepo();
    const categories = makeCategoryRepo([{ slug: "beauty", name: "Beauty" }]);
    const useCase = new SearchProductsUseCase(products, categories);

    await useCase.execute({ q: "BEAUTY" });

    expect(products.findByCategory).toHaveBeenCalledWith("beauty", 20);
  });

  it("respects a custom limit", async () => {
    const products = makeProductRepo();
    const categories = makeCategoryRepo();
    const useCase = new SearchProductsUseCase(products, categories);

    await useCase.execute({ q: "phone", limit: 5 });

    expect(products.search).toHaveBeenCalledWith({ q: "phone", limit: 5 });
  });
});
