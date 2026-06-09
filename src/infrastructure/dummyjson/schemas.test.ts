import { describe, expect, it } from "vitest";
import {
  dummyCategoryListSchema,
  dummyProductSearchSchema,
} from "./schemas";

describe("dummyProductSearchSchema", () => {
  it("parses a valid search response", () => {
    const parsed = dummyProductSearchSchema.parse({
      products: [
        {
          id: 1,
          sku: "ABC-123",
          title: "Item",
          price: 9.99,
          thumbnail: "https://cdn.dummyjson.com/x.png",
          category: "beauty",
        },
      ],
      total: 1,
    });
    expect(parsed.products[0].sku).toBe("ABC-123");
  });

  it("rejects when sku is missing", () => {
    expect(() =>
      dummyProductSearchSchema.parse({
        products: [
          {
            id: 1,
            title: "Item",
            price: 9.99,
            thumbnail: "x",
            category: "beauty",
          },
        ],
        total: 1,
      }),
    ).toThrow();
  });
});

describe("dummyCategoryListSchema", () => {
  it("parses category objects", () => {
    const parsed = dummyCategoryListSchema.parse([
      { slug: "beauty", name: "Beauty" },
      { slug: "fragrances", name: "Fragrances" },
    ]);
    expect(parsed).toHaveLength(2);
  });
});
