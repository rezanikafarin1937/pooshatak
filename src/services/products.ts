
import { access } from "node:fs/promises";
import path from "node:path";

import type { Product as RawProduct } from "@/lib/data/products";
import type { Product } from "@/types/product";

import { getCategoryById } from "@/lib/data/categories";

import {
  products,
  getProductsByAudienceAndCategory as filterProducts,
} from "@/lib/data/products";

const imagesDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "products",
);

async function getProductImage(
  images: string[] | undefined,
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

function normalizeProduct(
  raw: RawProduct,
  image: string | null,
): Product {
  const discount = raw.discount;

  let normalizedDiscount: Product["discount"] = null;

  if (discount && Number.isFinite(discount.value) && discount.value > 0) {
    if (discount.type === "percentage") {
      if (discount.value < 100) {
        normalizedDiscount = discount;
      }
    } else if (discount.type === "fixed") {
      normalizedDiscount = {
        type: "fixed",
        value: Math.min(discount.value, raw.price),
      };
    }
  }

  const category = raw.categoryId
    ? getCategoryById(raw.categoryId)
    : undefined;

  return {
    id: raw.id,
    title: raw.title,
    price: raw.price,
    discount: normalizedDiscount,
    image,
    category: category?.title ?? "سایر محصولات",
    usage: raw.tags?.join("، ") ?? "",
  };
}

export async function getFeaturedProducts(): Promise<Product[]> {
  // انتخاب ۸ محصول ابتدایی فهرست به‌صورت معکوس
  const selectedProducts = products.slice(0, 8).reverse();

  return Promise.all(
    selectedProducts.map(async (product) => {
      const image = await getProductImage(product.images);

      return normalizeProduct(product, image);
    }),
  );
}

export async function getAllProducts(): Promise<Product[]> {
  return Promise.all(
    products.map(async (product) => {
      const image = await getProductImage(product.images);

      return normalizeProduct(product, image);
    }),
  );
}

export async function getProductsByAudienceAndCategory(
  audienceId: string,
  categoryId: string,
): Promise<Product[]> {
  const selectedProducts = filterProducts(
    audienceId,
    categoryId,
  );

  return Promise.all(
    selectedProducts.map(async (product) => {
      const image = await getProductImage(product.images);

      return normalizeProduct(product, image);
    }),
  );
}

export async function getProductsByAudience(
  audienceId: string,
): Promise<Product[]> {
  const selectedProducts = products.filter(
    (product) => product.audienceId === audienceId,
  );

  return Promise.all(
    selectedProducts.map(async (product) => {
      const image = await getProductImage(product.images);

      return normalizeProduct(product, image);
    }),
  );
}
