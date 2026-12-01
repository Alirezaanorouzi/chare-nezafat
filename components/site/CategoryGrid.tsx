import Link from "next/link";
import { Card, CardTitle } from "@/components/ui/card";
import { CategoryIcon } from "@/lib/icons";

export type CategoryItem = {
  slug: string;
  nameFa: string;
  description: string | null;
  iconKey: string;
  serviceCount: number;
};

export function CategoryGrid({ categories }: { categories: CategoryItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-3">
      {categories.map((cat) => (
        <Link key={cat.slug} href={`/categories/${cat.slug}`} className="block">
          <Card className="h-full transition hover:border-brand-green/30 hover:bg-brand-sky/5">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-sky/15 text-brand-navy">
              <CategoryIcon iconKey={cat.iconKey} className="h-6 w-6" />
            </div>
            <CardTitle className="text-sm sm:text-base">{cat.nameFa}</CardTitle>
            {cat.description ? (
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                {cat.description}
              </p>
            ) : null}
            <p className="mt-2 text-xs font-medium text-brand-green">
              {cat.serviceCount} خدمت
            </p>
          </Card>
        </Link>
      ))}
    </div>
  );
}