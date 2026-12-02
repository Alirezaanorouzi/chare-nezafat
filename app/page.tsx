import Image from "next/image";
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
        <section className="overflow-hidden rounded-3xl bg-brand-cream shadow-md ring-1 ring-brand-navy/10">
          <div className="grid lg:grid-cols-2 lg:items-stretch">
            <div className="relative order-1 aspect-[5/4] w-full sm:aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[300px]">
              <Image
                src="/home/hero-team.jpg"
                alt="کارشناس چاره نظافت در حال نظافت آشپزخانه"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-brand-navy/15"
                aria-hidden
              />
            </div>
            <div className="order-2 flex flex-col justify-center p-5 sm:p-6 lg:order-1 lg:p-8">
              <p className="text-sm font-semibold text-brand-sky">
                به چاره نظافت خوش آمدید
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
                نظافت حرفه‌ای منزل، راه‌پله و شرکت
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-navy/75 sm:text-base">
                با جستجو در بالای صفحه خدمت مناسب را پیدا کنید یا از دسته‌بندی‌ها
                انتخاب کنید. هماهنگی سریع از طریق تماس یا واتساپ.
              </p>
              <div className="mt-5 md:hidden">
                <ContactButtons phone={settings.phone} whatsapp={settings.whatsapp} />
              </div>
            </div>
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

        <section className="mt-10 rounded-2xl bg-white/90 p-5 ring-1 ring-brand-navy/10">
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
                text: "رزرو با تماس، واتساپ یا فرم تماس.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream-deep text-brand-navy">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-brand-navy/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-brand-navy p-6 text-center text-brand-cream">
          <p className="text-lg font-bold">آماده نظافت هستید؟</p>
          <p className="text-sm text-brand-cream/85">
            همین حالا با ما در تماس باشید یا فرم تماس را پر کنید.
          </p>
          <Button
            asChild
            className="bg-brand-cream text-brand-navy hover:bg-brand-cream-deep"
          >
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