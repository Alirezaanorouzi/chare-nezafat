import { execSync } from "node:child_process";

import "./ensure-storage-dirs.mjs";

if (process.env.DATA_SOURCE !== "database") {
  process.exit(0);
}

execSync("npx prisma db push", { stdio: "inherit" });
execSync("npx prisma db seed", { stdio: "inherit" });