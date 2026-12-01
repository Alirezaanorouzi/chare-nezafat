import { Suspense } from "react";
import { getPublishedServices } from "@/lib/catalog";
import { searchPublishedServices } from "@/lib/search";
import { SiteShell } from "@/components/site/SiteShell";
import { ServiceCard } from "@/components/site/ServiceCard";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function ServicesPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const services = query
    ? await searchPublishedServices(query)
    : await getPublishedServices();

  return (
    <SiteShell>
      <Suspense fallback={null}>
        <div>
          <h1 className="text-2xl font-bold">همه خدمات نظافت</h1>
          {query ? (
            <p className="mt-1 text-sm text-slate-600">
              نتایج برای «{query}» — {services.length} مورد
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-600">
              از نوار جستجو در بالا برای فیلتر سریع استفاده کنید.
            </p>
          )}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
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
              خدمتی یافت نشد. عبارت دیگری جستجو کنید.
            </p>
          ) : null}
        </div>
      </Suspense>
    </SiteShell>
  );
}