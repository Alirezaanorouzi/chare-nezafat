import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";

/** Unique Latin slug for /blog/... — admin does not set this. */
export async function allocateBlogSlug(title: string): Promise<string> {
  const fromTitle = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 55);

  const candidates =
    fromTitle.length >= 3 ? [fromTitle] : [];
  candidates.push(`mag-${randomBytes(4).toString("hex")}`);

  for (const base of candidates) {
    let slug = base;
    let suffix = 2;
    while (await prisma.blogPost.findUnique({ where: { slug }, select: { id: true } })) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }
    return slug;
  }

  return `mag-${randomBytes(6).toString("hex")}`;
}