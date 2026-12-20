import { readDatabaseJsonSync } from "./sources/json";

export type ProductVariant = {
  id: string;
  productId: string;
  sizes: string[];
  colors: string[];
};

type VariantsDatabase = {
  variants: ProductVariant[];
};

const database =
  readDatabaseJsonSync<VariantsDatabase>("variants.json");

export const variants: ProductVariant[] = database.variants;

export function getVariants(): ProductVariant[] {
  return variants;
}

export function getVariantsByProductId(
  productId: string,
): ProductVariant | undefined {
  return variants.find(
    (variant) => variant.productId === productId
  );
}

export function getProductSizes(productId: string): string[] {
  return getVariantsByProductId(productId)?.sizes ?? [];
}

export function getProductColors(productId: string): string[] {
  return getVariantsByProductId(productId)?.colors ?? [];
}