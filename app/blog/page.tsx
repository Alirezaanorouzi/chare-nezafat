import Link from "next/link";
import { getPublishedBlogPosts } from "@/lib/blog";
import { SiteShell } from "@/components/site/SiteShell";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "مجله نظافت و نگهداری منزل | چاره نظافت",
  description:
    "راهنمای عملی درباره قیمت نظافت منزل در تهران، نظافت بعد از تولد، انتخاب شرکت معتبر و بیشتر.",
  path: "/blog",
  titleAbsolute: true,
});

export default async function BlogIndexPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <SiteShell showSearch={false}>
      <h1 className="text-2xl font-bold">مجله چاره نظافت</h1>
      <p className="mt-2 text-slate-600">
        مقالات آموزشی برای تصمیم بهتر قبل از رزرو خدمت.
      </p>
      <ul className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <li className="text-sm text-slate-500">به‌زودی مقاله جدید منتشر می‌شود.</li>
        ) : null}
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="rounded-2xl border border-slate-100 bg-white p-5">
              <time className="text-xs text-slate-400" dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString("fa-IR")}
              </time>
              <h2 className="mt-2 text-lg font-bold">
                <Link href={`/blog/${post.slug}`} className="hover:text-brand-sky">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-3 inline-block text-sm text-brand-sky"
              >
                ادامه مطلب
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}