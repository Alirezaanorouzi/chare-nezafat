import Link from "next/link";
import { notFound } from "next/navigation";
import { getAreaLanding } from "@/content/seo/areas";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactButtons } from "@/components/site/ContactButtons";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/site/JsonLd";
import { QuoteFormSection } from "@/components/seo/QuoteFormSection";
import { getSiteSettings } from "@/lib/settings";

export async function AreaLandingView({ slug }: { slug: string }) {
  const area = getAreaLanding(slug);
  if (!area) notFound();

  const settings = await getSiteSettings();

  return (
    <>
      <FaqPageJsonLd faqs={area.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "مناطق تهران", path: "/mantagheh" },
          { name: area.h1, path: area.path },
        ]}
      />
      <SiteShell showSearch={false}>
        <nav className="mb-4 text-sm text-slate-500">
          <Link href="/mantagheh" className="hover:text-brand-sky">
            مناطق تهران
          </Link>
          <span className="mx-2">/</span>
          <span>{area.h1}</span>
        </nav>

        <h1 className="text-2xl font-bold">{area.h1}</h1>
        <p className="mt-4 leading-8 text-slate-700">{area.lead}</p>
        <div className="mt-5">
          <ContactButtons phone={settings.phone} whatsapp={settings.whatsapp} />
        </div>

        <section className="mt-8">
          <h2 className="text-lg font-bold">محله‌ها و بلوارهای تحت پوشش</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {area.neighborhoods.map((n) => (
              <li
                key={n}
                className="rounded-full bg-brand-cream-deep px-3 py-1 text-sm text-brand-navy"
              >
                {n}
              </li>
            ))}
          </ul>
        </section>

        {area.paragraphs.map((p) => (
          <p key={p.slice(0, 30)} className="mt-4 leading-8 text-slate-700">
            {p}
          </p>
        ))}

        <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <h2 className="font-bold">نمونه درخواست‌های رایج در این منطقه</h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-700">
            {area.typicalJobs.map((j) => (
              <li key={j}>{j}</li>
            ))}
          </ul>
        </section>

        <p className="mt-6 text-sm text-slate-600">
          <span className="font-medium">زمان‌بندی: </span>
          {area.scheduling}
        </p>

        <p className="mt-6">
          <Link href="/nazafat-manzel-tehran" className="text-brand-sky hover:underline">
            اطلاعات کامل نظافت منزل در تهران
          </Link>
        </p>

        <section className="mt-10">
          <h2 className="font-bold">سوالات این منطقه</h2>
          <ul className="mt-4 space-y-3">
            {area.faqs.map((f) => (
              <li key={f.q} className="rounded-xl border border-slate-100 p-4 text-sm">
                <p className="font-semibold">{f.q}</p>
                <p className="mt-2 leading-7 text-slate-600">{f.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 max-w-lg">
          <h2 className="font-bold">درخواست در این محله</h2>
          <div className="mt-4">
            <QuoteFormSection defaultService="نظافت منزل در تهران" />
          </div>
        </section>
      </SiteShell>
    </>
  );
}