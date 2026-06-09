export type Product = {
  id: number;
  sku: string;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
};

export type ProductSearchResult = {
  products: Product[];
  total: number;
};

export type SearchProductsQuery = {
  q: string;
  limit: number;
};
