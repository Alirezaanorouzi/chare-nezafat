"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Menu, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/services", label: "خدمات", icon: Sparkles },
  { href: "/contact", label: "تماس", icon: Phone },
  { href: "/more", label: "بیشتر", icon: Menu },
];

export function MobileNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-cream-deep bg-brand-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      aria-label="منوی اصلی"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-2 py-2 text-xs",
                  active
                    ? "text-brand-navy font-semibold"
                    : "text-brand-navy/50 hover:text-brand-navy"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}