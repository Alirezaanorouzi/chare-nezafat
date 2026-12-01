import { AdminNav } from "@/components/admin/AdminNav";
import { CategoryForm } from "@/components/admin/CategoryForm";

export const metadata = { title: "دسته جدید" };

export default function NewCategoryPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">دسته جدید</h1>
      <AdminNav />
      <CategoryForm />
    </>
  );
}