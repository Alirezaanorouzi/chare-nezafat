import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS, getBlogPost } from "@/content/seo/blog";
import { SiteShell } from "@/components/site/SiteShell";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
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
  const post = getBlogPost(slug);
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
        <article className="mt-4">
          <h1 className="text-2xl font-bold">{post.title}</h1>
          <time className="mt-2 block text-sm text-slate-500" dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString("fa-IR")}
          </time>
          <p className="mt-4 leading-8 text-slate-700">{post.excerpt}</p>
          {post.sections.map((sec, i) => (
            <section key={i} className="mt-8">
              {sec.heading ? (
                <h2 className="text-lg font-bold text-brand-navy">{sec.heading}</h2>
              ) : null}
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className="mt-3 leading-8 text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          ))}
          {post.relatedLanding ? (
            <p className="mt-10 rounded-2xl bg-brand-cream/80 p-4 text-sm">
              مرحله بعد:{" "}
              <Link
                href={post.relatedLanding.href}
                className="font-semibold text-brand-sky hover:underline"
              >
                {post.relatedLanding.label}
              </Link>
            </p>
          ) : null}
        </article>
      </SiteShell>
    </>
  );
}