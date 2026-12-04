import Link from "next/link";
import { BookOpen, LayoutDashboard, Layers, Mail, Settings, Sparkles } from "lucide-react";

const links = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/categories", label: "دسته‌ها", icon: Layers },
  { href: "/admin/services", label: "خدمات", icon: Sparkles },
  { href: "/admin/blog", label: "مجله", icon: BookOpen },
  { href: "/admin/messages", label: "پیام‌ها", icon: Mail },
  { href: "/admin/settings", label: "تنظیمات", icon: Settings },
];

export function AdminNav() {
  return (
    <nav className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm hover:border-brand-sky"
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
      <Link href="/" className="mr-auto text-sm text-brand-sky">
        بازگشت به سایت
      </Link>
    </nav>
  );
}