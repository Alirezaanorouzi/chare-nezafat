import { notFound } from "next/navigation";
import {
  getCategoryBySlug,
  getServicesForCategory,
} from "@/lib/catalog";
import { isStaticPreview } from "@/lib/deploy-mode";
import { prisma } from "@/lib/prisma";
import { SiteShell } from "@/components/site/SiteShell";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CategoryIcon } from "@/lib/icons";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (isStaticPreview()) {
    const cat = await getCategoryBySlug(slug);
    if (!cat) return {};
    return { title: cat.nameFa, description: cat.description ?? undefined };
  }
  const cat = await prisma.category.findUnique({ where: { slug } });
  if (!cat) return {};
  return { title: cat.nameFa, description: cat.description ?? undefined };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const services = await getServicesForCategory(category.id);

  return (
    <SiteShell>
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-sky/15 text-brand-navy">
          <CategoryIcon iconKey={category.iconKey} className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{category.nameFa}</h1>
          {category.description ? (
            <p className="mt-1 text-slate-600">{category.description}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {services.map((s) => (
          <ServiceCard
            key={s.id}
            slug={s.slug}
            titleFa={s.titleFa}
            summary={s.summary}
            categoryName={s.category.nameFa}
            priceFrom={s.priceFrom}
            priceUnit={s.priceUnit}
            featured={s.featured}
          />
        ))}
      </div>

      {services.length === 0 ? (
        <p className="mt-8 text-center text-slate-500">
          فعلاً خدمتی در این دسته ثبت نشده است.
        </p>
      ) : null}
    </SiteShell>
  );
}