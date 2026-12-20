
import { readDatabaseJsonSync } from "./sources/json";

export type Category = {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
};

type CategoriesDatabase = {
  categories: Category[];
};

const database =
  readDatabaseJsonSync<CategoriesDatabase>("categories.json");

export const categories: Category[] = database.categories;

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
