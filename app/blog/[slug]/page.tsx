import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPostBySlug, getPublishedBlogSlugs } from "@/lib/blog";
import { SiteShell } from "@/components/site/SiteShell";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { BlogArticleBody } from "@/components/blog/BlogArticleBody";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getPublishedBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: `${post.title} | چاره نظافت`,
    description: post.metaDescription,
    path: `/blog/${slug}`,
    titleAbsolute: true,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "مجله", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ]}
      />
      <SiteShell showSearch={false}>
        <nav className="text-sm text-slate-500">
          <Link href="/blog" className="hover:text-brand-sky">
            مجله
          </Link>
          <span className="mx-2">/</span>
          <span>{post.title}</span>
        </nav>
        <BlogArticleBody post={post} slug={slug} />
      </SiteShell>
    </>
  );
}