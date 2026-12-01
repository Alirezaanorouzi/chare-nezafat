import { searchPublishedServices } from "@/lib/search";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CategoryGrid, type CategoryItem } from "@/components/site/CategoryGrid";

export async function HomeSearchResults({
  query,
  categories,
}: {
  query: string;
  categories: CategoryItem[];
}) {
  if (!query) return null;

  const services = await searchPublishedServices(query);

  return (
    <section className="mt-6" aria-live="polite">
      <h2 className="mb-3 text-lg font-bold">نتایج جستجو برای «{query}»</h2>
      {services.length === 0 ? (
        <div>
          <p className="mb-4 text-sm text-slate-600">
            خدمتی یافت نشد. یکی از دسته‌ها را امتحان کنید:
          </p>
          <CategoryGrid categories={categories.slice(0, 4)} />
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((s) => (
            <ServiceCard
              key={s.slug}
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
      )}
    </section>
  );
}