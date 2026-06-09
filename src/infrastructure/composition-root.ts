import { SearchProductsUseCase } from "@/application/search-products.use-case";
import { GetTopCategoriesUseCase } from "@/application/get-top-categories.use-case";
import { GetProductBySkuUseCase } from "@/application/get-product-by-sku.use-case";
import { DummyJsonProductRepository } from "./dummyjson/product.repository";
import { DummyJsonCategoryRepository } from "./dummyjson/category.repository";

export const productRepository = new DummyJsonProductRepository();
export const categoryRepository = new DummyJsonCategoryRepository();

export const searchProductsUseCase = new SearchProductsUseCase(
  productRepository,
  categoryRepository,
);
export const getTopCategoriesUseCase = new GetTopCategoriesUseCase(
  categoryRepository,
);
export const getProductBySkuUseCase = new GetProductBySkuUseCase(
  productRepository,
);
