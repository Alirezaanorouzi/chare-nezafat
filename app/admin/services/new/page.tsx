import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { ServiceForm } from "@/components/admin/ServiceForm";

export const metadata = { title: "خدمت جدید" };

export default async function NewServicePage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">خدمت جدید</h1>
      <AdminNav />
      <ServiceForm categories={categories} />
    </>
  );
}