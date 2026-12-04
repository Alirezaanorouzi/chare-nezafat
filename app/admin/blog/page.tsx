import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { Button } from "@/components/ui/button";

export const metadata = { title: "مدیریت مجله" };

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">مقالات مجله</h1>
        <Button asChild>
          <Link href="/admin/blog/new">مقاله جدید</Link>
        </Button>
      </div>
      <AdminNav />
      <div className="overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-sm">
          <thead className="border-b text-right text-slate-500">
            <tr>
              <th className="p-3">عنوان</th>
              <th className="p-3">نشانی</th>
              <th className="p-3">تاریخ</th>
              <th className="p-3">وضعیت</th>
              <th className="p-3">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-slate-500">
                  مقاله‌ای نیست. «مقاله جدید» را بزنید یا پس از استقرار seed اجرا می‌شود.
                </td>
              </tr>
            ) : null}
            {posts.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{p.title}</td>
                <td className="p-3 font-mono text-xs" dir="ltr">
                  /blog/{p.slug}
                </td>
                <td className="p-3">
                  {p.publishedAt.toLocaleDateString("fa-IR")}
                </td>
                <td className="p-3">{p.published ? "منتشر" : "پیش‌نویس"}</td>
                <td className="p-3">
                  <Link href={`/admin/blog/${p.id}`} className="text-brand-sky">
                    ویرایش
                  </Link>
                  {p.published ? (
                    <>
                      {" · "}
                      <Link href={`/blog/${p.slug}`} className="text-brand-sky">
                        مشاهده
                      </Link>
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}