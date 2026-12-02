import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  { icon: Shield, label: "مناطق تحت پوشش" },
  { icon: Clock, label: "نیروی حرفه‌ای" },
  { icon: Sparkles, label: "خدمات انجام‌شده" },
];

const tiles = [
  { href: "/categories/home", label: "نظافت منزل" },
  { href: "/categories/office", label: "نظافت شرکت" },
  { href: "/categories/post-renovation", label: "پس از بازسازی" },
  { href: "/categories/staircase", label: "نظافت راه‌پله" },
];

export function HomeServicesShowcase() {
  return (
    <section className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy via-brand-navy to-brand-sky text-brand-cream shadow-lg">
      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-8">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {tiles.map((tile, index) => (
              <Link
                key={tile.href}
                href={tile.href}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ring-brand-cream/20 transition hover:ring-brand-cream/50"
              >
                <Image
                  src="/home/services-promo.png"
                  alt={tile.label}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  style={{
                    objectPosition:
                      index === 0
                        ? "8% 12%"
                        : index === 1
                          ? "42% 12%"
                          : index === 2
                            ? "8% 58%"
                            : "42% 58%",
                  }}
                  sizes="(max-width: 1024px) 45vw, 220px"
                />
                <span className="absolute inset-x-2 bottom-2 rounded-lg bg-black/55 px-2 py-1 text-center text-xs font-medium backdrop-blur-sm sm:text-sm">
                  {tile.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col text-center lg:text-right">
          <p className="text-sm font-semibold text-brand-cream/90">خدمات ما</p>
          <h2 className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl">
            برای خانه و محل کار تمیز، به تیم متخصص نیاز دارید
          </h2>
          <p className="mt-3 text-sm leading-7 text-brand-cream/85 sm:text-base">
            از نظافت دوره‌ای منزل تا شرکت، راه‌پله و نظافت پس از بازسازی — سرویس
            مناسب را انتخاب کنید و همین امروز هماهنگ کنید.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-6 lg:justify-start">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-cream/15 text-brand-cream">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs text-brand-cream/90 sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center lg:justify-start">
            <Button
              asChild
              variant="outline"
              className="border-brand-cream/40 bg-brand-cream text-brand-navy hover:bg-brand-cream-deep"
            >
              <Link href="/services">
                مشاهده همه خدمات
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="relative mt-6 hidden h-36 overflow-hidden rounded-2xl lg:block">
            <Image
              src="/home/services-promo.png"
              alt=""
              fill
              className="object-cover object-[88%_center]"
              sizes="400px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}