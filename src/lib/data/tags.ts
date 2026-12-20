import { readDatabaseJsonSync } from "./sources/json";

export type Tag = {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
};

type TagsDatabase = {
  tags: Tag[];
};

const database =
  readDatabaseJsonSync<TagsDatabase>("tags.json");

export const tags: Tag[] = database.tags;

export function getTags(): Tag[] {
  return tags;
}

export function getTagById(
  id: string
): Tag | undefined {
  return tags.find((tag) => tag.id === id);
}

export function getTagBySlug(
  slug: string
): Tag | undefined {
  return tags.find((tag) => tag.slug === slug);
}