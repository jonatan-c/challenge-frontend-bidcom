import { describe, expect, it } from "vitest";
import {
  productRepository,
  categoryRepository,
  searchProductsUseCase,
  getTopCategoriesUseCase,
  getProductBySkuUseCase,
} from "./composition-root";
import { DummyJsonProductRepository } from "./dummyjson/product.repository";
import { DummyJsonCategoryRepository } from "./dummyjson/category.repository";
import { SearchProductsUseCase } from "@/application/search-products.use-case";
import { GetTopCategoriesUseCase } from "@/application/get-top-categories.use-case";
import { GetProductBySkuUseCase } from "@/application/get-product-by-sku.use-case";

describe("composition-root", () => {
  it("wires the product repository to its DummyJson implementation", () => {
    expect(productRepository).toBeInstanceOf(DummyJsonProductRepository);
  });

  it("wires the category repository to its DummyJson implementation", () => {
    expect(categoryRepository).toBeInstanceOf(DummyJsonCategoryRepository);
  });

  it("exposes a SearchProductsUseCase instance", () => {
    expect(searchProductsUseCase).toBeInstanceOf(SearchProductsUseCase);
  });

  it("exposes a GetTopCategoriesUseCase instance", () => {
    expect(getTopCategoriesUseCase).toBeInstanceOf(GetTopCategoriesUseCase);
  });

  it("exposes a GetProductBySkuUseCase instance", () => {
    expect(getProductBySkuUseCase).toBeInstanceOf(GetProductBySkuUseCase);
  });
});
