"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { cn, telLink } from "@/lib/utils";

export function FloatingCallButton({ phone }: { phone: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={telLink(phone)}
      className={cn(
        "fixed z-[60] flex h-14 w-14 items-center justify-center rounded-full",
        "bg-brand-green text-white shadow-lg shadow-brand-green/35",
        "transition-transform hover:scale-105 active:scale-95",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2",
        "bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6"
      )}
      aria-label="تماس مستقیم با چاره نظافت"
    >
      <Phone className="h-6 w-6" aria-hidden />
    </a>
  );
}