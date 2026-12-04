export type BlogSection = { heading?: string; paragraphs: string[] };

export type BlogPostView = {
  slug: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  excerpt: string;
  sections: BlogSection[];
  relatedLanding?: { href: string; label: string };
};