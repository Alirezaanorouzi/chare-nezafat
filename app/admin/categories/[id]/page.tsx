import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { CategoryForm } from "@/components/admin/CategoryForm";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "ویرایش دسته" };

export default async function EditCategoryPage({ params }: Props) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) notFound();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">ویرایش دسته</h1>
      <AdminNav />
      <CategoryForm category={category} />
    </>
  );
}