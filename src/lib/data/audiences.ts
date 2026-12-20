import { readDatabaseJsonSync } from "./sources/json";

export type Audience = {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
};

type AudiencesDatabase = {
  audiences: Audience[];
};

const database =
  readDatabaseJsonSync<AudiencesDatabase>("audiences.json");

export const audiences: Audience[] = database.audiences;

export function getAudiences(): Audience[] {
  return audiences;
}

export function getAudienceById(
  id: string
): Audience | undefined {
  return audiences.find((audience) => audience.id === id);
}

export function getAudienceBySlug(
  slug: string
): Audience | undefined {
  return audiences.find((audience) => audience.slug === slug);
}