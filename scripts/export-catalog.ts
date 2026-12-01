/**
 * Exports DB → data/site-catalog.json for Vercel static preview.
 * Run after seed: npm run db:seed && npm run catalog:export
 */
import { PrismaClient } from "@prisma/client";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

async function main() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  const categories = await prisma.category.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
  const services = await prisma.service.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { titleFa: "asc" }],
  });

  const payload = {
    exportedAt: new Date().toISOString(),
    settings,
    categories: categories.map((c) => ({
      id: c.id,
      nameFa: c.nameFa,
      slug: c.slug,
      description: c.description,
      iconKey: c.iconKey,
      sortOrder: c.sortOrder,
      published: c.published,
    })),
    services: services.map((s) => ({
      id: s.id,
      categoryId: s.categoryId,
      categorySlug: s.category.slug,
      category: {
        id: s.category.id,
        nameFa: s.category.nameFa,
        slug: s.category.slug,
        iconKey: s.category.iconKey,
      },
      titleFa: s.titleFa,
      slug: s.slug,
      summary: s.summary,
      body: s.body,
      priceFrom: s.priceFrom,
      priceUnit: s.priceUnit,
      tags: Array.isArray(s.tags) ? s.tags : [],
      featured: s.featured,
      published: s.published,
    })),
  };

  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const out = path.join(dir, "site-catalog.json");
  writeFileSync(out, JSON.stringify(payload, null, 2), "utf-8");
  console.log(`Wrote ${out} (${payload.services.length} services)`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });