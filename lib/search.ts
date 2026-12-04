import { prisma } from "@/lib/prisma";

function normalizeFa(text: string): string {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .trim();
}

function tagsToString(tags: unknown): string {
  if (Array.isArray(tags)) return tags.join(" ");
  if (typeof tags === "string") return tags;
  return "";
}

export async function searchPublishedServices(query: string) {
  const q = normalizeFa(query);
  if (!q) return [];

  const services = await prisma.service.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { titleFa: "asc" }],
  });

  return services.filter((s) => {
    const haystack = normalizeFa(
      [s.titleFa, s.summary, tagsToString(s.tags), s.category.nameFa].join(" ")
    );
    return haystack.includes(q);
  });
}

export async function searchPublishedCategories(query: string) {
  const q = normalizeFa(query);
  if (!q) return [];

  const categories = await prisma.category.findMany({
    where: { published: true },
    include: {
      _count: { select: { services: { where: { published: true } } } },
    },
    orderBy: { sortOrder: "asc" },
  });

  return categories.filter((c) => {
    const haystack = normalizeFa([c.nameFa, c.description ?? ""].join(" "));
    return haystack.includes(q);
  });
}