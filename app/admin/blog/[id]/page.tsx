import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { BlogPostForm } from "@/components/admin/BlogPostForm";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "ویرایش مقاله" };

export default async function EditBlogPostPage({ params }: Props) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">ویرایش مقاله</h1>
      <AdminNav />
      <BlogPostForm post={post} />
    </>
  );
}