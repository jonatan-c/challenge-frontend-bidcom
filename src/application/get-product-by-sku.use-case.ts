import type { IProductRepository } from "@/domain/product/product.repository";
import type { Product } from "@/domain/product/product.entity";

export class GetProductBySkuUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(sku: string): Promise<Product | null> {
    const normalized = sku.trim();
    if (!normalized) return null;
    return this.repository.findBySku(normalized);
  }
}
