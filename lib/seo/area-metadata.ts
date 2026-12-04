import { getAreaLanding } from "@/content/seo/areas";
import { pageMetadata } from "@/lib/seo/metadata";

export function areaLandingMetadata(slug: string) {
  const area = getAreaLanding(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: area.path,
    titleAbsolute: true,
  });
}