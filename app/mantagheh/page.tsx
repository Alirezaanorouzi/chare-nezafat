import Link from "next/link";
import { AREA_LANDINGS } from "@/content/seo/areas";
import { SiteShell } from "@/components/site/SiteShell";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "مناطق تحت پوشش نظافت منزل در تهران | چاره نظافت",
  description:
    "صفحات منطقه‌ای چاره نظافت برای سعادت‌آباد، ونک، شهرک غرب و منطقه ۲۲. محتوای مختص هر محله که واقعاً سرویس‌دهی می‌کنیم.",
  path: "/mantagheh",
  titleAbsolute: true,
});

export default function MantaghehHubPage() {
  return (
    <SiteShell showSearch={false}>
      <h1 className="text-2xl font-bold">مناطق تحت پوشش در تهران</h1>
      <p className="mt-4 leading-8 text-slate-700">
        برای هر محله‌ای که فعالانه سرویس می‌دهیم صفحه‌ای با جزئیات محلی داریم؛
        تکرار نام محله بدون محتوای مفید نداریم.
      </p>
      <ul className="mt-8 space-y-3">
        {AREA_LANDINGS.map((a) => (
          <li key={a.slug}>
            <Link
              href={a.path}
              className="block rounded-2xl border border-slate-100 bg-white p-4 hover:border-brand-sky/40"
            >
              <p className="font-semibold text-brand-navy">{a.h1}</p>
              <p className="mt-1 text-sm text-slate-600">{a.lead.slice(0, 140)}…</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm">
        <Link href="/nazafat-manzel-tehran" className="text-brand-sky hover:underline">
          بازگشت به صفحه نظافت منزل تهران
        </Link>
      </p>
    </SiteShell>
  );
}