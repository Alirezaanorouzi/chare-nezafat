import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceLanding } from "@/content/seo/landings";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactButtons } from "@/components/site/ContactButtons";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/site/JsonLd";
import { QuoteFormSection } from "@/components/seo/QuoteFormSection";
import { getSiteSettings } from "@/lib/settings";

export async function ServiceLandingView({ slug }: { slug: string }) {
  const landing = getServiceLanding(slug);
  if (!landing) notFound();

  const settings = await getSiteSettings();

  return (
    <>
      <FaqPageJsonLd faqs={landing.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: landing.h1.split("|")[0].trim(), path: landing.path },
        ]}
      />
      <SiteShell showSearch={false}>
        <nav className="mb-4 text-sm text-slate-500">
          <Link href="/" className="hover:text-brand-sky">
            خانه
          </Link>
          <span className="mx-2">/</span>
          <span>{landing.h1.split("|")[0].trim()}</span>
        </nav>

        <header>
          <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">{landing.h1}</h1>
          <p className="mt-4 leading-8 text-slate-700">{landing.lead}</p>
          <div className="mt-5">
            <ContactButtons phone={settings.phone} whatsapp={settings.whatsapp} />
          </div>
        </header>

        {landing.sections.map((sec) => (
          <section key={sec.heading} className="mt-8">
            <h2 className="text-xl font-bold text-brand-navy">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-3 leading-8 text-slate-700">
                {p}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10 rounded-2xl bg-white p-5 ring-1 ring-brand-navy/10">
          <h2 className="text-xl font-bold">این خدمت شامل چه کارهایی است؟</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-7 text-slate-700">
            {landing.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">مراحل همکاری</h2>
          <ol className="mt-4 space-y-4">
            {landing.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-sky/20 text-sm font-bold text-brand-navy">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="text-sm leading-7 text-slate-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 rounded-2xl bg-brand-cream/80 p-5">
          <h2 className="text-xl font-bold">قیمت و برآورد هزینه</h2>
          <p className="mt-3 leading-8 text-slate-700">{landing.pricingNote}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">مناطق تحت پوشش در تهران</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {landing.coverage.map((c) => (
              <li
                key={c}
                className="rounded-xl border border-slate-100 bg-white px-3 py-2 text-sm text-slate-700"
              >
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link href="/mantagheh" className="text-brand-sky hover:underline">
              صفحات منطقه‌ای سعادت‌آباد، ونک و بیشتر
            </Link>
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">مزایا و تضمین کیفیت</h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-slate-700">
            {landing.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-7 text-slate-600">{landing.guarantee}</p>
        </section>

        {landing.catalogLinks.length > 0 ? (
          <section className="mt-8">
            <h2 className="text-lg font-bold">جزئیات بیشتر در کاتالوگ</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {landing.catalogLinks.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/services/${c.slug}`}
                    className="rounded-full bg-brand-sky/15 px-3 py-1 text-sm text-brand-navy hover:bg-brand-sky/25"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="text-xl font-bold">سوالات متداول</h2>
          <ul className="mt-4 space-y-3">
            {landing.faqs.map((f) => (
              <li
                key={f.q}
                className="rounded-2xl border border-slate-100 bg-white p-4"
              >
                <h3 className="font-semibold text-brand-navy">{f.q}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{f.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 flex flex-wrap gap-2">
          {landing.relatedLandings.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="text-sm text-brand-sky hover:underline"
            >
              {r.label} ←
            </Link>
          ))}
        </section>

        <section
          id="request-quote"
          className="mt-12 scroll-mt-24 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"
        >
          <h2 className="text-lg font-bold">درخواست قیمت و رزرو</h2>
          <p className="mt-1 text-sm text-slate-600">
            فرم کوتاه را پر کنید یا مستقیم تماس بگیرید.
          </p>
          <div className="mt-4 max-w-lg">
            <QuoteFormSection defaultService={landing.defaultServiceInterest} />
          </div>
        </section>
      </SiteShell>
    </>
  );
}