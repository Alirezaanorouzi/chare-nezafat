"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { isStaticPreview } from "@/lib/deploy-mode";
import { prisma } from "@/lib/prisma";
import {
  categorySchema,
  serviceSchema,
  settingsSchema,
} from "@/lib/validators";

async function requireAdmin() {
  if (isStaticPreview()) {
    throw new Error("پنل مدیریت در نسخه آزمایشی غیرفعال است");
  }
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
    telegram: formData.get("telegram"),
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

export async function markMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await prisma.contactMessage.update({
    where: { id },
    data: { read },
  });
  revalidatePath("/admin/messages");
}