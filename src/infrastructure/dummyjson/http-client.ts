export const DUMMYJSON_BASE_URL = "https://dummyjson.com";

export type FetchFn = typeof fetch;

export class DummyJsonHttpClient {
  constructor(
    private readonly baseUrl: string = DUMMYJSON_BASE_URL,
    private readonly fetchFn: FetchFn = fetch,
  ) {}

  async getJson<T>(path: string): Promise<T> {
    const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
    const res = await this.fetchFn(url);
    if (!res.ok) {
      throw new Error(`DummyJSON request failed: ${res.status} ${url}`);
    }
    return (await res.json()) as T;
  }
}
