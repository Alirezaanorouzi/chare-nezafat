import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { formatPriceToman } from "@/lib/utils";

type ServiceCardProps = {
  slug: string;
  titleFa: string;
  summary: string;
  categoryName: string;
  priceFrom?: number | null;
  priceUnit?: string | null;
  featured?: boolean;
};

export function ServiceCard({
  slug,
  titleFa,
  summary,
  categoryName,
  priceFrom,
  priceUnit,
  featured,
}: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} className="block">
      <Card className="h-full border-brand-navy/10 bg-white/90 transition hover:border-brand-navy/25 hover:shadow-md">
        <div className="mb-2 flex items-start justify-between gap-2">
          <CardTitle className="leading-snug">{titleFa}</CardTitle>
          {featured ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-cream-deep px-2 py-0.5 text-xs text-brand-navy">
              <Sparkles className="h-3 w-3" />
              ویژه
            </span>
          ) : null}
        </div>
        <p className="mb-3 text-sm text-slate-600 line-clamp-2">{summary}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-brand-cream-deep px-2 py-1 text-brand-navy">
            {categoryName}
          </span>
          {priceFrom != null ? (
            <span className="font-medium text-brand-navy">
              از {formatPriceToman(priceFrom)} {priceUnit ?? ""}
            </span>
          ) : null}
        </div>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-sky">
          جزئیات بیشتر
          <ArrowLeft className="h-4 w-4" />
        </span>
      </Card>
    </Link>
  );
}