import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { ServiceForm } from "@/components/admin/ServiceForm";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "ویرایش خدمت" };

export default async function EditServicePage({ params }: Props) {
  const { id } = await params;
  const [service, categories] = await Promise.all([
    prisma.service.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!service) notFound();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">ویرایش خدمت</h1>
      <AdminNav />
      <ServiceForm service={service} categories={categories} />
    </>
  );
}