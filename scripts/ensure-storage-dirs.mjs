import fs from "node:fs";
import path from "node:path";

const root = process.env.STORAGE_ROOT
  ? path.isAbsolute(process.env.STORAGE_ROOT)
    ? process.env.STORAGE_ROOT
    : path.join(process.cwd(), process.env.STORAGE_ROOT)
  : path.join(process.cwd(), "storage");

for (const sub of ["data", "uploads"]) {
  fs.mkdirSync(path.join(root, sub), { recursive: true });
}