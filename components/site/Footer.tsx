import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { telLink } from "@/lib/utils";
import { SERVICE_LANDINGS } from "@/content/seo/landings";

const footerLinks = [
  { href: "/about", label: "درباره ما" },
  { href: "/reviews", label: "نظرات مشتریان" },
  { href: "/blog", label: "مجله" },
  { href: "/mantagheh", label: "مناطق تهران" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/contact", label: "تماس" },
  { href: "/privacy", label: "حریم خصوصی" },
];

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="mt-auto border-t border-slate-100 bg-brand-navy text-white">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-2">
        <div>
          <p className="text-lg font-bold">چاره نظافت — تهران</p>
          <p className="mt-2 text-sm text-white/80">{settings.metaDescription}</p>
          <p className="mt-3 text-sm text-white/80">
            ساعات پاسخ‌گویی: {settings.workingHours}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium">تماس (NAP)</p>
          <p className="mt-1">
            <a
              href={telLink(settings.phone)}
              className="text-white/90 hover:text-white"
              dir="ltr"
            >
              {settings.phone}
            </a>
          </p>
          <p className="mt-1 text-white/80">
            منطقه خدمت: تهران — بدون مراجعه حضوری به دفتر
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-4">
        <p className="text-xs font-medium text-white/70">خدمات اصلی</p>
        <nav className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/80">
          {SERVICE_LANDINGS.map((l) => (
            <Link key={l.slug} href={l.path} className="hover:text-white">
              {l.h1.split("|")[0].trim()}
            </Link>
          ))}
        </nav>
      </div>
      <nav className="mx-auto flex max-w-5xl flex-wrap gap-4 border-t border-white/10 px-4 py-4 text-sm text-white/80">
        <Link href="/services" className="hover:text-white">
          کاتالوگ خدمات
        </Link>
        {footerLinks.map(({ href, label }) => (
          <Link key={href} href={href} className="hover:text-white">
            {label}
          </Link>
        ))}
      </nav>
      <p className="pb-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} چاره نظافت
      </p>
    </footer>
  );
}