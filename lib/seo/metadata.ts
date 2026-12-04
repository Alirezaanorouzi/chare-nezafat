import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site-url";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  /** When true, title is used as-is without the site template suffix */
  titleAbsolute?: boolean;
}): Metadata {
  const canonical = absoluteUrl(opts.path);
  return {
    title: opts.titleAbsolute ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      locale: "fa_IR",
      type: "website",
    },
  };
}