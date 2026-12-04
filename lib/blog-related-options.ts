import { SERVICE_LANDINGS } from "@/content/seo/landings";

export const BLOG_RELATED_LINK_OPTIONS: { href: string; label: string }[] = [
  ...SERVICE_LANDINGS.map((l) => ({
    href: l.path,
    label: l.h1.split("|")[0].trim(),
  })),
  { href: "/contact", label: "تماس با چاره نظافت" },
  { href: "/mantagheh", label: "مناطق تهران" },
];