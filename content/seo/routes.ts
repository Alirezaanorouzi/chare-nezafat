import { AREA_LANDINGS } from "@/content/seo/areas";
import { SERVICE_LANDINGS } from "@/content/seo/landings";

export const PUBLIC_STATIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/services",
  "/reviews",
  "/privacy",
  "/blog",
  "/mantagheh",
] as const;

export function staticSitemapPaths(): string[] {
  return [
    ...PUBLIC_STATIC_PATHS,
    ...SERVICE_LANDINGS.map((l) => l.path),
    ...AREA_LANDINGS.map((a) => a.path),
  ];
}