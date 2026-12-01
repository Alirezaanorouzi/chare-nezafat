"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Props = {
  defaultValue?: string;
  placeholder?: string;
  syncToUrl?: boolean;
  urlPath?: string;
  onQueryChange?: (q: string) => void;
  className?: string;
  debounceMs?: number;
};

export function SearchBar({
  defaultValue = "",
  placeholder = "جستجوی خدمات نظافت…",
  syncToUrl = false,
  urlPath = "/services",
  onQueryChange,
  className,
  debounceMs = 300,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(
    defaultValue || searchParams.get("q") || ""
  );

  useEffect(() => {
    if (!syncToUrl) return;
    const q = value.trim();
    const currentQ = searchParams.get("q")?.trim() ?? "";
    if (q === currentQ) return;

    const t = window.setTimeout(() => {
      if (onQueryChange) onQueryChange(q);
      const params = new URLSearchParams(searchParams.toString());
      if (q) params.set("q", q);
      else params.delete("q");
      const qs = params.toString();
      router.replace(qs ? `${urlPath}?${qs}` : urlPath, { scroll: false });
    }, debounceMs);
    return () => window.clearTimeout(t);
  }, [
    value,
    debounceMs,
    syncToUrl,
    onQueryChange,
    router,
    searchParams,
    urlPath,
  ]);

  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-sky"
        aria-hidden
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pr-10"
        aria-label="جستجو"
        enterKeyHint="search"
      />
    </div>
  );
}