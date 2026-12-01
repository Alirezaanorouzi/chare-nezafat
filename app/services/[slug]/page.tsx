import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { isStaticPreview } from "@/lib/deploy-mode";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactButtons } from "@/components/site/ContactButtons";
import { getSiteSettings } from "@/lib/settings";
import { formatPriceToman } from "@/lib/utils";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (isStaticPreview()) {
    const service = await getServiceBySlug(slug);
    if (!service) return {};
    return { title: service.titleFa, description: service.summary };
  }
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return {};
  return { title: service.titleFa, description: service.summary };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const settings = await getSiteSettings();

  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const paragraphs = service.body.split("\n").filter(Boolean);

  return (
    <SiteShell showSearch={false}>
      <nav className="mb-4 text-sm text-slate-500">
        <Link href="/services" className="hover:text-brand-sky">
          خدمات
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/categories/${service.category.slug}`}
          className="hover:text-brand-sky"
        >
          {service.category.nameFa}
        </Link>
      </nav>

      <article>
        <h1 className="text-2xl font-bold">{service.titleFa}</h1>
        <p className="mt-2 text-slate-600">{service.summary}</p>
        {service.priceFrom != null ? (
          <p className="mt-4 rounded-xl bg-brand-sky/10 px-4 py-3 text-sm font-semibold text-brand-navy">
            از {formatPriceToman(service.priceFrom)}{" "}
            {service.priceUnit ?? "تومان"}
          </p>
        ) : null}

        <div className="prose prose-sm mt-6 max-w-none text-slate-700">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mb-3 leading-7">
              {p}
            </p>
          ))}
        </div>

        <section className="mt-8 hidden rounded-2xl border border-slate-100 bg-white p-4 md:block">
          <h2 className="mb-3 font-bold">رزرو این خدمت</h2>
          <ContactButtons
            phone={settings.phone}
            whatsapp={settings.whatsapp}
            telegram={settings.telegram}
          />
        </section>
      </article>

      <div className="fixed inset-x-0 bottom-14 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <ContactButtons
          phone={settings.phone}
          whatsapp={settings.whatsapp}
          telegram={settings.telegram}
          compact
        />
      </div>
    </SiteShell>
  );
}