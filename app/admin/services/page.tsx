import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { Button } from "@/components/ui/button";

export const metadata = { title: "مدیریت خدمات" };

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    include: { category: true },
    orderBy: { titleFa: "asc" },
  });

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">خدمات</h1>
        <Button asChild>
          <Link href="/admin/services/new">خدمت جدید</Link>
        </Button>
      </div>
      <AdminNav />
      <div className="overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-sm">
          <thead className="border-b text-right text-slate-500">
            <tr>
              <th className="p-3">عنوان</th>
              <th className="p-3">دسته</th>
              <th className="p-3">ویژه</th>
              <th className="p-3">وضعیت</th>
              <th className="p-3">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-slate-500">
                  هنوز خدمتی ثبت نشده است. «خدمت جدید» را بزنید.
                </td>
              </tr>
            ) : null}
            {services.map((s) => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{s.titleFa}</td>
                <td className="p-3">{s.category.nameFa}</td>
                <td className="p-3">{s.featured ? "بله" : "—"}</td>
                <td className="p-3">{s.published ? "منتشر" : "پیش‌نویس"}</td>
                <td className="p-3">
                  <Link href={`/admin/services/${s.id}`} className="text-brand-sky">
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