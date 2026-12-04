"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  blogPostSchema,
  categorySchema,
  serviceSchema,
  settingsSchema,
} from "@/lib/validators";
import { parseBlogSections } from "@/lib/blog-sections";
import { BLOG_RELATED_LINK_OPTIONS } from "@/lib/blog-related-options";
import { allocateBlogSlug } from "@/lib/generate-blog-slug";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("دسترسی مجاز نیست");
}

function parseTags(tags?: string | null): string[] {
  if (!tags?.trim()) return [];
  return tags
    .split(/[,،]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export async function upsertCategory(formData: FormData) {
  await requireAdmin();
  const data = categorySchema.parse({
    nameFa: formData.get("nameFa"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
    iconKey: formData.get("iconKey"),
    sortOrder: formData.get("sortOrder"),
    published: formData.get("published") === "on",
  });

  const id = formData.get("id") as string | null;
  if (id) {
    await prisma.category.update({ where: { id }, data });
  } else {
    await prisma.category.create({ data });
  }
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/categories");
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  await prisma.category.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/categories");
}

export async function upsertService(formData: FormData) {
  await requireAdmin();
  const priceRaw = formData.get("priceFrom");
  const priceFrom =
    priceRaw && String(priceRaw).trim() !== ""
      ? Number(priceRaw)
      : null;
  const data = serviceSchema.parse({
    categoryId: formData.get("categoryId"),
    titleFa: formData.get("titleFa"),
    slug: formData.get("slug"),
    summary: formData.get("summary"),
    body: formData.get("body"),
    priceFrom,
    priceUnit: formData.get("priceUnit") || null,
    tags: formData.get("tags") || "",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  });

  const payload = {
    ...data,
    tags: parseTags(data.tags),
    priceFrom: data.priceFrom ?? null,
    priceUnit: data.priceUnit ?? null,
  };

  const id = formData.get("id") as string | null;
  if (id) {
    await prisma.service.update({ where: { id }, data: payload });
  } else {
    await prisma.service.create({ data: payload });
  }
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  await prisma.service.delete({ where: { id } });
  revalidatePath("/services");
  revalidatePath("/admin/services");
}

export async function updateSettings(formData: FormData) {
  await requireAdmin();
  const data = settingsSchema.parse({
    phone: formData.get("phone"),
    whatsapp: formData.get("whatsapp"),
    address: formData.get("address"),
    workingHours: formData.get("workingHours"),
    metaTitle: formData.get("metaTitle"),
    metaDescription: formData.get("metaDescription"),
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: data,
    create: { id: "default", ...data },
  });
  revalidatePath("/");
  revalidatePath("/admin/settings");
}

function revalidateBlogPaths(slug?: string) {
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function upsertBlogPost(formData: FormData) {
  await requireAdmin();
  const href = (formData.get("relatedLandingHref") as string) || "";
  const label = (formData.get("relatedLandingLabel") as string) || "";
  const data = blogPostSchema.parse({
    title: formData.get("title"),
    metaDescription: formData.get("metaDescription"),
    excerpt: formData.get("excerpt"),
    sectionsRaw: formData.get("sectionsRaw"),
    relatedLandingHref: href || undefined,
    relatedLandingLabel: label || undefined,
    publishedAt: formData.get("publishedAt"),
    published: formData.get("published") === "on",
  });

  const sections = parseBlogSections(data.sectionsRaw);
  let relatedLandingHref = data.relatedLandingHref ?? null;
  let relatedLandingLabel = data.relatedLandingLabel?.trim() || null;
  if (relatedLandingHref && !relatedLandingLabel) {
    relatedLandingLabel =
      BLOG_RELATED_LINK_OPTIONS.find((o) => o.href === relatedLandingHref)?.label ??
      null;
  }
  const payload = {
    title: data.title,
    metaDescription: data.metaDescription,
    excerpt: data.excerpt,
    sections,
    relatedLandingHref,
    relatedLandingLabel,
    publishedAt: new Date(data.publishedAt),
    published: data.published,
  };

  const id = formData.get("id") as string | null;
  let slug: string;
  if (id) {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new Error("مقاله یافت نشد");
    slug = existing.slug;
    await prisma.blogPost.update({ where: { id }, data: payload });
  } else {
    slug = await allocateBlogSlug(data.title);
    await prisma.blogPost.create({ data: { ...payload, slug } });
  }
  revalidateBlogPaths(slug);
  revalidatePath("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  const row = await prisma.blogPost.delete({ where: { id } });
  revalidateBlogPaths(row.slug);
  revalidatePath("/admin/blog");
}

export async function markMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await prisma.contactMessage.update({
    where: { id },
    data: { read },
  });
  revalidatePath("/admin/messages");
}