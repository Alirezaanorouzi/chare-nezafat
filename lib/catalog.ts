import catalogJson from "@/data/site-catalog.json";
import { isStaticPreview } from "@/lib/deploy-mode";
import { prisma } from "@/lib/prisma";
import type { SiteSettings } from "@/lib/types/site-settings";

type StaticCatalog = typeof catalogJson;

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

function staticSettings(): SiteSettings {
  const s = catalogJson.settings;
  if (!s) throw new Error("site-catalog.json: settings missing");
  return s as SiteSettings;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isStaticPreview()) return staticSettings();

  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  if (settings) return settings;
  return prisma.siteSettings.create({
    data: staticSettings(),
  });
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
  if (isStaticPreview()) {
    const services = catalogJson.services.filter((s) => s.published);
    return catalogJson.categories
      .filter((c) => c.published)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((c) => ({
        ...c,
        description: c.description ?? null,
        _count: {
          services: services.filter((s) => s.categorySlug === c.slug).length,
        },
      }));
  }

  return prisma.category.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { services: { where: { published: true } } } },
    },
  });
}

export async function getCategoryBySlug(slug: string) {
  if (isStaticPreview()) {
    return (
      catalogJson.categories.find((c) => c.slug === slug && c.published) ?? null
    );
  }
  return prisma.category.findFirst({
    where: { slug, published: true },
  });
}

export async function getServicesForCategory(categoryId: string) {
  if (isStaticPreview()) {
    const cat = catalogJson.categories.find((c) => c.id === categoryId);
    if (!cat) return [];
    return catalogJson.services
      .filter((s) => s.categorySlug === cat.slug && s.published)
      .map(mapStaticService);
  }

  return prisma.service.findMany({
    where: { categoryId, published: true },
    include: { category: true },
    orderBy: { titleFa: "asc" },
  });
}

function mapStaticService(s: StaticCatalog["services"][number]): ServiceRow {
  return {
    id: s.id,
    categoryId: s.categoryId,
    titleFa: s.titleFa,
    slug: s.slug,
    summary: s.summary,
    body: s.body,
    priceFrom: s.priceFrom,
    priceUnit: s.priceUnit,
    tags: s.tags,
    featured: s.featured,
    published: s.published,
    category: s.category,
  };
}

export async function getPublishedServices(): Promise<ServiceRow[]> {
  if (isStaticPreview()) {
    return catalogJson.services
      .filter((s) => s.published)
      .map(mapStaticService)
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.titleFa.localeCompare(b.titleFa, "fa");
      });
  }

  return prisma.service.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { titleFa: "asc" }],
  });
}

export async function getFeaturedServices(take: number): Promise<ServiceRow[]> {
  if (isStaticPreview()) {
    return catalogJson.services
      .filter((s) => s.published && s.featured)
      .slice(0, take)
      .map(mapStaticService);
  }

  return prisma.service.findMany({
    where: { published: true, featured: true },
    include: { category: true },
    take,
    orderBy: { titleFa: "asc" },
  });
}

export async function getServiceBySlug(slug: string) {
  if (isStaticPreview()) {
    const s = catalogJson.services.find(
      (x) => x.slug === slug && x.published
    );
    return s ? mapStaticService(s) : null;
  }

  return prisma.service.findFirst({
    where: { slug, published: true },
    include: { category: true },
  });
}

export async function getServiceSlugsForContact() {
  if (isStaticPreview()) {
    return catalogJson.services
      .filter((s) => s.published)
      .map((s) => ({ slug: s.slug, titleFa: s.titleFa }))
      .sort((a, b) => a.titleFa.localeCompare(b.titleFa, "fa"));
  }

  return prisma.service.findMany({
    where: { published: true },
    select: { slug: true, titleFa: true },
    orderBy: { titleFa: "asc" },
  });
}