import Link from "next/link";
import { signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isStaticPreview } from "@/lib/deploy-mode";
import { AdminNav } from "@/components/admin/AdminNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = { title: "داشبورد" };

export default async function AdminDashboardPage() {
  if (isStaticPreview()) return null;

  const [serviceCount, unread, categoryCount] = await Promise.all([
    prisma.service.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.category.count(),
  ]);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">پنل مدیریت</h1>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <Button type="submit" variant="outline" size="sm">
            خروج از پنل
          </Button>
        </form>
      </div>
      <AdminNav />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">خدمات</p>
          <p className="text-3xl font-bold">{serviceCount}</p>
          <Link href="/admin/services" className="text-sm text-brand-sky">
            مدیریت
          </Link>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">دسته‌ها</p>
          <p className="text-3xl font-bold">{categoryCount}</p>
          <Link href="/admin/categories" className="text-sm text-brand-sky">
            مدیریت
          </Link>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">پیام‌های خوانده‌نشده</p>
          <p className="text-3xl font-bold text-brand-green">{unread}</p>
          <Link href="/admin/messages" className="text-sm text-brand-sky">
            صندوق ورودی
          </Link>
        </Card>
      </div>
    </>
  );
}