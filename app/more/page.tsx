import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { ChevronLeft } from "lucide-react";

const links = [
  { href: "/about", label: "درباره چاره نظافت" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/services", label: "همه خدمات" },
  { href: "/contact", label: "تماس و فرم درخواست" },
  { href: "/admin", label: "ورود مدیران" },
];

export const metadata = {
  title: "منوی بیشتر",
  robots: { index: false, follow: false },
};

export default function MorePage() {
  return (
    <SiteShell showSearch={false}>
      <h1 className="text-2xl font-bold">بیشتر</h1>
      <ul className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center justify-between px-4 py-4 text-brand-navy hover:bg-slate-50"
            >
              {label}
              <ChevronLeft className="h-4 w-4 text-slate-400" />
            </Link>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}