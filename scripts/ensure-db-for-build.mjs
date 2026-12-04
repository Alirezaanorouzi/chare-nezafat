import { execSync } from "node:child_process";

import "./ensure-storage-dirs.mjs";

if (!process.env.DATABASE_URL) {
  console.warn("[build] DATABASE_URL not set; skipping prisma db push/seed");
  process.exit(0);
}

execSync("npx prisma db push", { stdio: "inherit" });
execSync("npx prisma db seed", { stdio: "inherit" });