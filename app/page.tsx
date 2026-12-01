import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, Shield, Users } from "lucide-react";
import { getFeaturedServices, getPublishedCategories } from "@/lib/catalog";
import { SiteShell } from "@/components/site/SiteShell";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ContactButtons } from "@/components/site/ContactButtons";
import { HomeSearchResults } from "@/components/site/HomeSearchResults";
import { LocalBusinessJsonLd } from "@/components/site/JsonLd";
import { getSiteSettings } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { HomeServicesShowcase } from "@/components/site/HomeServicesShowcase";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function HomePage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const settings = await getSiteSettings();

  const [categoriesRaw, featured] = await Promise.all([
    getPublishedCategories(),
    getFeaturedServices(4),
  ]);

  const categories = categoriesRaw.map((c) => ({
    slug: c.slug,
    nameFa: c.nameFa,
    description: c.description,
    iconKey: c.iconKey,
    serviceCount: c._count.services,
  }));

  return (
    <>
      <LocalBusinessJsonLd settings={settings} />
      <SiteShell searchUrlPath="/">
        <section className="rounded-3xl bg-gradient-to-l from-brand-sky/20 to-white p-5 shadow-sm ring-1 ring-brand-sky/20">
          <p className="text-sm font-medium text-brand-green">به چاره نظافت خوش آمدید</p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
            نظافت حرفه‌ای منزل، راه‌پله و شرکت
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            با جستجو در بالای صفحه خدمت مناسب را پیدا کنید یا از دسته‌بندی‌ها
            انتخاب کنید. هماهنگی سریع از طریق تماس، واتساپ یا تلگرام.
          </p>
          <div className="mt-5 md:hidden">
            <ContactButtons
              phone={settings.phone}
              whatsapp={settings.whatsapp}
              telegram={settings.telegram}
            />
          </div>
        </section>

        <Suspense
          fallback={
            query ? (
              <p className="mt-6 text-sm text-slate-500">در حال جستجو…</p>
            ) : null
          }
        >
          <HomeSearchResults query={query} categories={categories} />
        </Suspense>

        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-bold">دسته‌بندی خدمات</h2>
            <Link href="/services" className="text-sm text-brand-sky">
              همه خدمات
            </Link>
          </div>
          <CategoryGrid categories={categories} />
        </section>

        <HomeServicesShowcase />

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">خدمات ویژه</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {featured.map((s) => (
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
        </section>

        <section className="mt-10 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <h2 className="mb-4 text-xl font-bold">چرا چاره نظافت؟</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "مواد و تجهیزات استاندارد",
                text: "بهداشت و ایمنی برای خانواده و محل کار شما.",
              },
              {
                icon: Users,
                title: "تیم آموزش‌دیده",
                text: "نیروهای قابل اعتماد با تجربه نظافت در ایران.",
              },
              {
                icon: CheckCircle2,
                title: "هماهنگی آسان",
                text: "رزرو با تماس، واتساپ، تلگرام یا فرم تماس.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-brand-navy p-6 text-center text-white">
          <p className="text-lg font-bold">آماده نظافت هستید؟</p>
          <p className="text-sm text-white/80">
            همین حالا با ما در تماس باشید یا فرم تماس را پر کنید.
          </p>
          <Button asChild variant="accent">
            <Link href="/contact">درخواست خدمات</Link>
          </Button>
        </section>

        <section className="mt-8 text-center">
          <Link href="/faq" className="text-sm text-brand-sky hover:underline">
            سوالات متداول درباره نظافت و قیمت‌ها
          </Link>
        </section>
      </SiteShell>
    </>
  );
}