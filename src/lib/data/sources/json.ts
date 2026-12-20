import "server-only";
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

function getDatabasePath(fileName: string): string {
  return path.join(
    process.cwd(),
    "public",
    "database",
    fileName
  );
}

export async function readDatabaseJson<T>(
  fileName: string
): Promise<T> {
  const filePath = getDatabasePath(fileName);
  const fileContent = await readFile(filePath, "utf-8");

  return JSON.parse(fileContent) as T;
}

export function readDatabaseJsonSync<T>(
  fileName: string
): T {
  const filePath = getDatabasePath(fileName);
  const fileContent = readFileSync(filePath, "utf-8");

  return JSON.parse(fileContent) as T;
}

