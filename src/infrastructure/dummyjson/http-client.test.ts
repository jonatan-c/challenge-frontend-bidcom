import { describe, expect, it, vi } from "vitest";
import {
  DUMMYJSON_BASE_URL,
  DummyJsonHttpClient,
  type FetchFn,
} from "./http-client";

const makeFetch = (response: Partial<Response>): FetchFn =>
  vi.fn().mockResolvedValue(response) as unknown as FetchFn;

describe("DummyJsonHttpClient", () => {
  it("prepends the base URL to relative paths and returns parsed JSON", async () => {
    const data = { products: [], total: 0 };
    const fetchFn = makeFetch({
      ok: true,
      json: vi.fn().mockResolvedValue(data),
    });
    const client = new DummyJsonHttpClient(DUMMYJSON_BASE_URL, fetchFn);

    const result = await client.getJson("/products");

    expect(fetchFn).toHaveBeenCalledWith(`${DUMMYJSON_BASE_URL}/products`);
    expect(result).toEqual(data);
  });

  it("uses the path as-is when it is an absolute URL", async () => {
    const fetchFn = makeFetch({
      ok: true,
      json: vi.fn().mockResolvedValue({}),
    });
    const client = new DummyJsonHttpClient(DUMMYJSON_BASE_URL, fetchFn);

    await client.getJson("https://other.example.com/data");

    expect(fetchFn).toHaveBeenCalledWith("https://other.example.com/data");
  });

  it("honors a custom baseUrl when provided", async () => {
    const fetchFn = makeFetch({
      ok: true,
      json: vi.fn().mockResolvedValue({}),
    });
    const client = new DummyJsonHttpClient(
      "https://staging.example.com",
      fetchFn,
    );

    await client.getJson("/x");

    expect(fetchFn).toHaveBeenCalledWith("https://staging.example.com/x");
  });

  it("throws an error including the status when the response is not ok", async () => {
    const fetchFn = makeFetch({
      ok: false,
      status: 500,
      json: vi.fn(),
    });
    const client = new DummyJsonHttpClient(DUMMYJSON_BASE_URL, fetchFn);

    await expect(client.getJson("/boom")).rejects.toThrow(/500/);
  });

  it("throws an error including the URL when the response is not ok", async () => {
    const fetchFn = makeFetch({
      ok: false,
      status: 404,
      json: vi.fn(),
    });
    const client = new DummyJsonHttpClient(DUMMYJSON_BASE_URL, fetchFn);

    await expect(client.getJson("/missing")).rejects.toThrow(/\/missing/);
  });
});
