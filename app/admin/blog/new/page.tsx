import { AdminNav } from "@/components/admin/AdminNav";
import { BlogPostForm } from "@/components/admin/BlogPostForm";

export const metadata = { title: "مقاله جدید" };

export default function NewBlogPostPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">مقاله جدید</h1>
      <AdminNav />
      <BlogPostForm />
    </>
  );
}