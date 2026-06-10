import { describe, expect, it, vi } from "vitest";
import { DummyJsonCategoryRepository } from "./category.repository";
import type { DummyJsonHttpClient } from "./http-client";

type FakeHttp = { getJson: ReturnType<typeof vi.fn> };

const makeHttp = (response: unknown): FakeHttp => ({
  getJson: vi.fn().mockResolvedValue(response),
});

const asHttp = (fake: FakeHttp) =>
  fake as unknown as DummyJsonHttpClient;

describe("DummyJsonCategoryRepository", () => {
  it("calls /products/categories and maps the response", async () => {
    const http = makeHttp([
      { slug: "beauty", name: "Beauty" },
      { slug: "fragrances", name: "Fragrances" },
    ]);
    const repo = new DummyJsonCategoryRepository(asHttp(http));

    const result = await repo.list();

    expect(http.getJson).toHaveBeenCalledWith("/products/categories");
    expect(result).toEqual([
      { slug: "beauty", name: "Beauty" },
      { slug: "fragrances", name: "Fragrances" },
    ]);
  });

  it("returns an empty array when the API returns no categories", async () => {
    const http = makeHttp([]);
    const repo = new DummyJsonCategoryRepository(asHttp(http));

    const result = await repo.list();

    expect(result).toEqual([]);
  });

  it("throws when the response shape is invalid", async () => {
    const http = makeHttp([{ slug: "beauty" }]);
    const repo = new DummyJsonCategoryRepository(asHttp(http));

    await expect(repo.list()).rejects.toThrow();
  });
});
