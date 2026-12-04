import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import "./ensure-storage-dirs.mjs";
import { migrateLegacyDatabaseFile } from "./migrate-legacy-storage.mjs";

const isDatabase =
  process.env.DATA_SOURCE === "database" &&
  process.env.NEXT_PUBLIC_STATIC_SITE !== "true";

if (isDatabase) {
  const dbUrl = process.env.DATABASE_URL ?? "";
  if (!dbUrl.includes("storage/")) {
    console.warn(
      "[storage] Warning: DATABASE_URL should point under storage/ on Liara (e.g. file:./storage/data/chare-nezafat.db)"
    );
  }
  migrateLegacyDatabaseFile();
  execSync("npx prisma db push", { stdio: "inherit" });

  const root = path.join(process.cwd(), "storage");
  const marker = path.join(root, "data", ".initialized");

  if (!fs.existsSync(marker)) {
    execSync("npx prisma db seed", { stdio: "inherit" });
    fs.mkdirSync(path.dirname(marker), { recursive: true });
    fs.writeFileSync(marker, new Date().toISOString(), "utf-8");
  }
}

execSync("npx next start", { stdio: "inherit" });