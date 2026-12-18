
import { readFile } from "node:fs/promises";
import path from "node:path";
import { access } from "node:fs/promises";

import type { RawProduct, Product } from "@/types/product";

type ProductsData = {
  products: RawProduct[];
};

const databasePath = path.join(
  process.cwd(),
  "public",
  "database",
  "products.json"
);

const imagesDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "products"
);

function parseNumber(value: string | number | null | undefined): number {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  const result = Number.parseFloat(String(value).replace(/,/g, ""));

  return Number.isFinite(result) ? result : 0;
}

async function getProductImage(
  images: string[] | undefined
): Promise<string | null> {
  if (!images?.length) return null;

  const imageName = images[0];

  const extensions = [".webp", ".jpg", ".jpeg", ".png"];

  for (const extension of extensions) {
    const fileName = `${imageName}${extension}`;
    const filePath = path.join(imagesDirectory, fileName);

    try {
      await access(filePath);
      return `/images/products/${fileName}`;
    } catch {
      // بررسی پسوند بعدی
    }
  }

  return null;
}

function normalizeProduct(raw: RawProduct, image: string | null): Product {
  const discount = parseNumber(raw.discount);

  return {
    id: raw.id,
    title: raw.title,
    price: parseNumber(raw.price),
    discount:
      discount > 0 && discount < 100
        ? discount
        : 0,
    image,
    category: raw.cat?.trim() || "سایر محصولات",
    usage: raw.usage?.trim() || "",
  };
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const fileContent = await readFile(databasePath, "utf-8");

  const data = JSON.parse(fileContent) as ProductsData;

  const products = data.products ?? [];

  // انتخاب ۸ محصول انتهایی فهرست
  const selectedProducts = products.slice(-8).reverse();

  return Promise.all(
    selectedProducts.map(async (product) => {
      const image = await getProductImage(product.images);

      return normalizeProduct(product, image);
    })
  );
}
