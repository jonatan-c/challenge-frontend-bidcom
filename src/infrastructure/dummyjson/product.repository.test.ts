import { describe, expect, it, vi } from "vitest";
import { DummyJsonProductRepository } from "./product.repository";
import type { DummyJsonHttpClient } from "./http-client";

type FakeHttp = { getJson: ReturnType<typeof vi.fn> };

const makeHttp = (response: unknown): FakeHttp => ({
  getJson: vi.fn().mockResolvedValue(response),
});

const asHttp = (fake: FakeHttp) =>
  fake as unknown as DummyJsonHttpClient;

const sampleRawProduct = {
  id: 1,
  sku: "ABC-123",
  title: "Test product",
  price: 99,
  thumbnail: "https://cdn.dummyjson.com/x.png",
  category: "beauty",
};

describe("DummyJsonProductRepository", () => {
  describe("search", () => {
    it("calls /products/search with the encoded query and limit", async () => {
      const http = makeHttp({ products: [], total: 0 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      await repo.search({ q: "phone case", limit: 10 });

      const url = http.getJson.mock.calls[0][0] as string;
      expect(url.startsWith("/products/search?")).toBe(true);
      const params = new URLSearchParams(url.split("?")[1]);
      expect(params.get("q")).toBe("phone case");
      expect(params.get("limit")).toBe("10");
      expect(params.get("select")).toContain("sku");
    });

    it("maps the raw response into ProductSearchResult", async () => {
      const http = makeHttp({ products: [sampleRawProduct], total: 1 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      const result = await repo.search({ q: "x", limit: 5 });

      expect(result).toEqual({
        products: [
          {
            id: 1,
            sku: "ABC-123",
            title: "Test product",
            price: 99,
            thumbnail: "https://cdn.dummyjson.com/x.png",
            category: "beauty",
          },
        ],
        total: 1,
      });
    });

    it("throws when the response shape is invalid", async () => {
      const http = makeHttp({ products: [{ id: 1, title: "no sku" }], total: 1 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      await expect(repo.search({ q: "x", limit: 5 })).rejects.toThrow();
    });
  });

  describe("findBySku", () => {
    it("returns the product whose sku matches", async () => {
      const other = { ...sampleRawProduct, id: 2, sku: "OTHER" };
      const http = makeHttp({
        products: [other, sampleRawProduct],
        total: 2,
      });
      const repo = new DummyJsonProductRepository(asHttp(http));

      const result = await repo.findBySku("ABC-123");

      expect(result).not.toBeNull();
      expect(result?.sku).toBe("ABC-123");
      expect(result?.title).toBe("Test product");
    });

    it("returns null when no product matches the sku", async () => {
      const http = makeHttp({
        products: [sampleRawProduct],
        total: 1,
      });
      const repo = new DummyJsonProductRepository(asHttp(http));

      const result = await repo.findBySku("MISSING");

      expect(result).toBeNull();
    });

    it("returns null when the API returns an empty list", async () => {
      const http = makeHttp({ products: [], total: 0 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      const result = await repo.findBySku("ANY");

      expect(result).toBeNull();
    });
  });

  describe("findByCategory", () => {
    it("calls /products/category/<slug> URL-encoding the slug", async () => {
      const http = makeHttp({ products: [], total: 0 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      await repo.findByCategory("home decoration", 5);

      const url = http.getJson.mock.calls[0][0] as string;
      expect(url).toContain("/products/category/home%20decoration");
      expect(url).toContain("limit=5");
    });

    it("maps the raw response into ProductSearchResult", async () => {
      const http = makeHttp({ products: [sampleRawProduct], total: 1 });
      const repo = new DummyJsonProductRepository(asHttp(http));

      const result = await repo.findByCategory("beauty", 20);

      expect(result.products).toHaveLength(1);
      expect(result.products[0].sku).toBe("ABC-123");
      expect(result.total).toBe(1);
    });
  });
});
