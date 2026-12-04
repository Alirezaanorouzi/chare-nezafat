import fs from "node:fs";
import path from "node:path";

/** One-time: move SQLite from old Liara path (storage/dev.db) to storage/data/. */
export function migrateLegacyDatabaseFile() {
  const url = process.env.DATABASE_URL ?? "";
  if (!url.startsWith("file:") || !url.includes("storage")) return;

  const rel = url.replace(/^file:\.?\/?/, "").replace(/\\/g, "/");
  const target = path.join(process.cwd(), rel);
  const legacy = path.join(process.cwd(), "storage", "dev.db");

  if (fs.existsSync(target) || !fs.existsSync(legacy)) return;

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(legacy, target);
  console.log(`[storage] Migrated ${legacy} → ${target}`);
}