import { prisma } from "@/lib/prisma";
import type { BlogPostView, BlogSection } from "@/lib/blog-types";
import type { BlogPost as BlogPostRow } from "@prisma/client";

function mapRow(row: BlogPostRow): BlogPostView {
  const sections = row.sections as BlogSection[];
  return {
    slug: row.slug,
    title: row.title,
    metaDescription: row.metaDescription,
    excerpt: row.excerpt,
    sections: Array.isArray(sections) ? sections : [],
    publishedAt: row.publishedAt.toISOString().slice(0, 10),
    relatedLanding:
      row.relatedLandingHref && row.relatedLandingLabel
        ? { href: row.relatedLandingHref, label: row.relatedLandingLabel }
        : undefined,
  };
}

export async function getPublishedBlogPosts(): Promise<BlogPostView[]> {
  const rows = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return rows.map(mapRow);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostView | null> {
  const row = await prisma.blogPost.findFirst({
    where: { slug, published: true },
  });
  return row ? mapRow(row) : null;
}

export async function getPublishedBlogSlugs(): Promise<string[]> {
  const rows = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true },
    orderBy: { publishedAt: "desc" },
  });
  return rows.map((r) => r.slug);
}

export async function getBlogSitemapEntries(): Promise<
  { slug: string; updatedAt: Date }[]
> {
  return prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
    orderBy: { publishedAt: "desc" },
  });
}