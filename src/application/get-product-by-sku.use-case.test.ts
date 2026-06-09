import { describe, expect, it, vi } from "vitest";
import { GetProductBySkuUseCase } from "./get-product-by-sku.use-case";
import type { IProductRepository } from "@/domain/product/product.repository";
import type { Product } from "@/domain/product/product.entity";

const product: Product = {
  id: 1,
  sku: "BEA-ESS-001",
  title: "Essence Mascara",
  price: 9.99,
  thumbnail: "https://cdn.dummyjson.com/x.png",
  category: "beauty",
};

const makeRepo = (
  found: Product | null = product,
): IProductRepository => ({
  search: vi.fn().mockResolvedValue({ products: [], total: 0 }),
  findBySku: vi.fn().mockResolvedValue(found),
  findByCategory: vi.fn().mockResolvedValue({ products: [], total: 0 }),
});

describe("GetProductBySkuUseCase", () => {
  it("trims the sku before querying the repository", async () => {
    const repo = makeRepo();
    const useCase = new GetProductBySkuUseCase(repo);

    const result = await useCase.execute("  BEA-ESS-001  ");

    expect(repo.findBySku).toHaveBeenCalledWith("BEA-ESS-001");
    expect(result).toEqual(product);
  });

  it("returns null without calling the repository when the sku is empty", async () => {
    const repo = makeRepo();
    const useCase = new GetProductBySkuUseCase(repo);

    const result = await useCase.execute("   ");

    expect(result).toBeNull();
    expect(repo.findBySku).not.toHaveBeenCalled();
  });

  it("forwards null when the repository finds no match", async () => {
    const repo = makeRepo(null);
    const useCase = new GetProductBySkuUseCase(repo);

    const result = await useCase.execute("UNKNOWN-001");

    expect(result).toBeNull();
    expect(repo.findBySku).toHaveBeenCalledWith("UNKNOWN-001");
  });
});
