import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { SearchBar } from "@/components/site/SearchBar";
import { ContactButtons } from "@/components/site/ContactButtons";

type Props = {
  phone: string;
  whatsapp: string;
  telegram: string;
  showSearch?: boolean;
  searchUrlPath?: string;
};

export function Header({
  phone,
  whatsapp,
  telegram,
  showSearch = true,
  searchUrlPath = "/services",
}: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/brand/logo.jpg"
              alt="چاره نظافت"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover"
              priority
            />
            <StageName />
          </Link>
          <div className="hidden md:block">
            <ContactButtons
              phone={phone}
              whatsapp={whatsapp}
              telegram={telegram}
              compact
            />
          </div>
        </div>
        {showSearch ? (
          <Suspense fallback={null}>
            <SearchBar syncToUrl urlPath={searchUrlPath} />
          </Suspense>
        ) : null}
      </div>
    </header>
  );
}

function StageName() {
  return (
    <div className="leading-tight">
      <span className="block text-base font-bold text-brand-navy">چاره نظافت</span>
      <span className="text-xs text-slate-500">نظافت حرفه‌ای در ایران</span>
    </div>
  );
}