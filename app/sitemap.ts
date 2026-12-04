import type { MetadataRoute } from "next";
import { staticSitemapPaths } from "@/content/seo/routes";
import { getBlogSitemapEntries } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getBlogSitemapEntries();
  const paths = [
    ...staticSitemapPaths(),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
  ];

  return paths.map((path) => {
    const blog = blogPosts.find((p) => `/blog/${p.slug}` === path);
    const lastModified = blog?.updatedAt ?? new Date();
    return {
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.startsWith("/blog") ? 0.6 : 0.8,
    };
  });
}