import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, Shield, Users } from "lucide-react";
import { getFeaturedServices, getPublishedCategories } from "@/lib/catalog";
import { SERVICE_LANDINGS } from "@/content/seo/landings";
import { HOME_FAQS } from "@/content/seo/home-faq";
import { SiteShell } from "@/components/site/SiteShell";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ContactButtons } from "@/components/site/ContactButtons";
import { HomeSearchResults } from "@/components/site/HomeSearchResults";
import { CleaningServiceJsonLd, FaqPageJsonLd } from "@/components/site/JsonLd";
import { QuoteFormSection } from "@/components/seo/QuoteFormSection";
import { getSiteSettings } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { HomeServicesShowcase } from "@/components/site/HomeServicesShowcase";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "چاره نظافت | خدمات نظافت منزل، ساختمان و اداری در تهران",
  description:
    "چاره نظافت؛ خدمات نظافت منزل، ساختمان، اداری، شیشه‌شویی و نظافت پس از نصب در تهران. رزرو آنلاین، تیم آموزش‌دیده و پشتیبانی سریع.",
  path: "/",
  titleAbsolute: true,
});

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
      <CleaningServiceJsonLd settings={settings} />
      <FaqPageJsonLd faqs={HOME_FAQS} />
      <SiteShell searchUrlPath="/">
        <section className="overflow-hidden rounded-3xl bg-brand-cream shadow-md ring-1 ring-brand-navy/10">
          <div className="grid lg:grid-cols-2 lg:items-stretch">
            <div className="relative order-1 aspect-[5/4] w-full sm:aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[300px]">
              <Image
                src="/home/hero-team.jpg"
                alt="تیم چاره نظافت در حال نظافت منزل در تهران"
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
                خدمات نظافت در تهران
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
                چاره نظافت — نظافت منزل، ساختمان و اداری با تیم آموزش‌دیده
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-navy/75 sm:text-base">
                برای خانواده‌ها، مدیران ساختمان و کسب‌وکارهای تهران؛ رزرو سریع با
                تماس، واتساپ یا فرم درخواست قیمت.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <ContactButtons phone={settings.phone} whatsapp={settings.whatsapp} />
                <Button asChild variant="outline" className="border-brand-navy/20">
                  <Link href="#request-quote">درخواست قیمت</Link>
                </Button>
                <Button asChild variant="ghost" className="hidden sm:inline-flex">
                  <Link href="/contact">رزرو آنلاین</Link>
                </Button>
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
          <h2 className="text-xl font-bold">خدمات اصلی در تهران</h2>
          <p className="mt-2 text-sm text-slate-600">
            هر صفحه برای یک نیاز مشخص طراحی شده است.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {SERVICE_LANDINGS.map((l) => (
              <li key={l.slug}>
                <Link
                  href={l.path}
                  className="block rounded-2xl border border-slate-100 bg-white p-4 hover:border-brand-sky/40"
                >
                  <p className="font-semibold text-brand-navy">
                    {l.h1.split("|")[0].trim()}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {l.metaDescription}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl bg-brand-navy/5 p-5">
          <h2 className="text-lg font-bold">پوشش جغرافیایی</h2>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            بیشتر نواحی غرب، شمال و مرکز تهران؛ صفحات منطقه‌ای برای سعادت‌آباد،
            ونک، شهرک غرب و منطقه ۲۲.
          </p>
          <Link href="/mantagheh" className="mt-3 inline-block text-sm text-brand-sky">
            مشاهده مناطق ←
          </Link>
        </section>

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
                text: "بهداشت و ایمنی برای خانواده و محل کار شما در تهران.",
              },
              {
                icon: Users,
                title: "تیم آموزش‌دیده",
                text: "نیروهای قابل اعتماد با تجربه نظافت مسکونی و اداری.",
              },
              {
                icon: CheckCircle2,
                title: "هماهنگی و تضمین بازبینی",
                text: "زمان شفاف، پشتیبانی سریع و بازبینی در صورت نیاز.",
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

        <section className="mt-10">
          <h2 className="text-xl font-bold">سوالات متداول</h2>
          <ul className="mt-4 space-y-3">
            {HOME_FAQS.map((f) => (
              <li
                key={f.q}
                className="rounded-2xl border border-slate-100 bg-white p-4 text-sm"
              >
                <p className="font-semibold text-brand-navy">{f.q}</p>
                <p className="mt-2 leading-7 text-slate-600">{f.a}</p>
              </li>
            ))}
          </ul>
          <Link href="/faq" className="mt-4 inline-block text-sm text-brand-sky">
            همه سوالات
          </Link>
        </section>

        <section
          id="request-quote"
          className="mt-10 scroll-mt-24 rounded-2xl bg-white p-5 ring-1 ring-brand-navy/10"
        >
          <h2 className="text-lg font-bold">فرم درخواست قیمت کوتاه</h2>
          <p className="mt-1 text-sm text-slate-600">
            نام، تماس، نوع خدمت، محله و تاریخ تقریبی را وارد کنید.
          </p>
          <div className="mt-4 max-w-lg">
            <QuoteFormSection id="home-quote" />
          </div>
        </section>

        <section className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-brand-navy p-6 text-center text-brand-cream">
          <p className="text-lg font-bold">آماده نظافت در تهران هستید؟</p>
          <p className="text-sm text-brand-cream/85">
            همین حالا تماس بگیرید یا از صفحات تخصصی هر خدمت استفاده کنید.
          </p>
          <Button
            asChild
            className="bg-brand-cream text-brand-navy hover:bg-brand-cream-deep"
          >
            <Link href="/nazafat-manzel-tehran">نظافت منزل تهران</Link>
          </Button>
        </section>
      </SiteShell>
    </>
  );
}