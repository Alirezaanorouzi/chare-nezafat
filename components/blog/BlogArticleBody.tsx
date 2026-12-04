import Link from "next/link";
import type { BlogPostView } from "@/lib/blog-types";

export function BlogArticleBody({ post, slug }: { post: BlogPostView; slug: string }) {
  return (
    <article className="mt-4">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <time className="mt-2 block text-sm text-slate-500" dateTime={post.publishedAt}>
        {new Date(post.publishedAt).toLocaleDateString("fa-IR")}
      </time>
      <p className="mt-4 leading-8 text-slate-700">{post.excerpt}</p>
      {post.sections.map((sec, i) => (
        <section key={`${slug}-sec-${i}`} className="mt-8">
          {sec.heading ? (
            <h2 className="text-lg font-bold text-brand-navy">{sec.heading}</h2>
          ) : null}
          {sec.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="mt-3 leading-8 text-slate-700">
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
  );
}