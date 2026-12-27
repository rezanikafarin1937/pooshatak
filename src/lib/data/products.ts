import { readDatabaseJsonSync } from "./sources/json";

export type ProductDiscount = {
  type: "percentage" | "fixed";
  value: number;
};

export type ProductDimensions = {
  values: number[];
  unit: string;
};

export type ProductAttributes = {
  material: string | null;
  model: string | null;
  dimensions: ProductDimensions | null;
};

export type ProductSize = {
  type: "multiple" | "one_size" | "not_applicable";
  options: string[];
  sourceValue: string | null;
  note: string | null;
};

export type Product = {
  id: string;
  title: string;
  price: number;
  discount: ProductDiscount | null;
  audienceId: string | null;
  categoryId: string | null;
  productType: string | null;
  attributes: ProductAttributes;
  size: ProductSize;
  colors: string[];
  tags: string[];
  description: string | null;
  images: string[];
};

type ProductsDatabase = {
  schemaVersion: number;
  currency: string;
  products: Product[];
};

const database =
  readDatabaseJsonSync<ProductsDatabase>("products.json");

export const products: Product[] = database.products;

export const currency = database.currency;

export function getProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(
    (product) => product.categoryId === categoryId
  );
}

export function getProductsByAudience(audienceId: string): Product[] {
  return products.filter(
    (product) => product.audienceId === audienceId
  );
}

export function getProductsByTag(tag: string): Product[] {
  return products.filter(
    (product) => product.tags.includes(tag)
  );
}

export function searchProducts(query: string): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function getProductsByAudienceAndCategory(
  audienceId: string,
  categoryId: string
): Product[] {
  return products.filter(
    (product) =>
      product.audienceId === audienceId &&
      product.categoryId === categoryId
  );
}
