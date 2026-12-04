import { prisma } from "@/lib/prisma";
import { applySiteContactEnv } from "@/lib/site-contact-env";

export type ServiceRow = {
  id: string;
  categoryId: string;
  titleFa: string;
  slug: string;
  summary: string;
  body: string;
  priceFrom: number | null;
  priceUnit: string | null;
  tags: unknown;
  featured: boolean;
  published: boolean;
  category: {
    id: string;
    nameFa: string;
    slug: string;
    iconKey?: string;
  };
};

export async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  const row =
    settings ??
    (await prisma.siteSettings.create({
      data: { id: "default" },
    }));
  return applySiteContactEnv(row);
}

export type CategoryWithCount = {
  id: string;
  nameFa: string;
  slug: string;
  description: string | null;
  iconKey: string;
  sortOrder: number;
  published: boolean;
  _count: { services: number };
};

export async function getPublishedCategories(): Promise<CategoryWithCount[]> {
  return prisma.category.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { services: { where: { published: true } } } },
    },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findFirst({
    where: { slug, published: true },
  });
}

export async function getServicesForCategory(categoryId: string) {
  return prisma.service.findMany({
    where: { categoryId, published: true },
    include: { category: true },
    orderBy: { titleFa: "asc" },
  });
}

export async function getPublishedServices(): Promise<ServiceRow[]> {
  return prisma.service.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { titleFa: "asc" }],
  });
}

export async function getFeaturedServices(take: number): Promise<ServiceRow[]> {
  return prisma.service.findMany({
    where: { published: true, featured: true },
    include: { category: true },
    take,
    orderBy: { titleFa: "asc" },
  });
}

export async function getServiceBySlug(slug: string) {
  return prisma.service.findFirst({
    where: { slug, published: true },
    include: { category: true },
  });
}

export async function getServiceSlugsForContact() {
  return prisma.service.findMany({
    where: { published: true },
    select: { slug: true, titleFa: true },
    orderBy: { titleFa: "asc" },
  });
}