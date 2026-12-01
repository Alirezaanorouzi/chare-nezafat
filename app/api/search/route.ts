import { NextResponse } from "next/server";
import { searchPublishedCategories, searchPublishedServices } from "@/lib/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";

  if (!q) {
    return NextResponse.json({ services: [], categories: [] });
  }

  const [services, categories] = await Promise.all([
    searchPublishedServices(q),
    searchPublishedCategories(q),
  ]);

  return NextResponse.json({
    services: services.map((s) => ({
      slug: s.slug,
      titleFa: s.titleFa,
      summary: s.summary,
      categoryName: s.category.nameFa,
      categorySlug: s.category.slug,
      priceFrom: s.priceFrom,
      priceUnit: s.priceUnit,
      featured: s.featured,
    })),
    categories: categories.map((c) => ({
      slug: c.slug,
      nameFa: c.nameFa,
      description: c.description,
      iconKey: c.iconKey,
      serviceCount: c._count.services,
    })),
  });
}