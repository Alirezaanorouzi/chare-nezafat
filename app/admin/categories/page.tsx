import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { Button } from "@/components/ui/button";

export const metadata = { title: "مدیریت دسته‌ها" };

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { services: true } } },
  });

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">دسته‌ها</h1>
        <Button asChild>
          <Link href="/admin/categories/new">دسته جدید</Link>
        </Button>
      </div>
      <AdminNav />
      <div className="overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-sm">
          <thead className="border-b text-right text-slate-500">
            <tr>
              <th className="p-3">نام</th>
              <th className="p-3">نشانی URL</th>
              <th className="p-3">خدمات</th>
              <th className="p-3">وضعیت</th>
              <th className="p-3">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-slate-500">
                  هنوز دسته‌ای ثبت نشده است. «دسته جدید» را بزنید.
                </td>
              </tr>
            ) : null}
            {categories.map((c) => (
              <tr key={c.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{c.nameFa}</td>
                <td className="p-3 font-mono text-xs" dir="ltr">
                  {c.slug}
                </td>
                <td className="p-3">{c._count.services}</td>
                <td className="p-3">{c.published ? "منتشر" : "پیش‌نویس"}</td>
                <td className="p-3">
                  <Link href={`/admin/categories/${c.id}`} className="text-brand-sky">
                    ویرایش
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}