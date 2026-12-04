import { getServiceLanding } from "@/content/seo/landings";
import { pageMetadata } from "@/lib/seo/metadata";

export function serviceLandingMetadata(slug: string) {
  const landing = getServiceLanding(slug);
  if (!landing) return {};
  return pageMetadata({
    title: landing.metaTitle,
    description: landing.metaDescription,
    path: landing.path,
    titleAbsolute: true,
  });
}