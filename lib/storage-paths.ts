import path from "node:path";

/**
 * Liara disk mount (liara.json → `storage`). All durable files live here in production.
 */
export function storageRoot(): string {
  const root = process.env.STORAGE_ROOT;
  if (root) return path.isAbsolute(root) ? root : path.join(process.cwd(), root);
  return path.join(process.cwd(), "storage");
}

export function storageDataDir(): string {
  return path.join(storageRoot(), "data");
}

export function storageUploadsDir(): string {
  return path.join(storageRoot(), "uploads");
}

/** Default SQLite path on Liara disk (set DATABASE_URL to match in production). */
export function productionDatabaseUrl(): string {
  return "file:./storage/data/chare-nezafat.db";
}