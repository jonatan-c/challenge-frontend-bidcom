import { z } from "zod";

export const dummyProductSchema = z.object({
  id: z.number(),
  sku: z.string(),
  title: z.string(),
  price: z.number(),
  thumbnail: z.string(),
  category: z.string(),
});

export const dummyProductSearchSchema = z.object({
  products: z.array(dummyProductSchema),
  total: z.number(),
});

export const dummyCategorySchema = z.object({
  slug: z.string(),
  name: z.string(),
});

export const dummyCategoryListSchema = z.array(dummyCategorySchema);

export type DummyProduct = z.infer<typeof dummyProductSchema>;
export type DummyProductSearch = z.infer<typeof dummyProductSearchSchema>;
export type DummyCategory = z.infer<typeof dummyCategorySchema>;
