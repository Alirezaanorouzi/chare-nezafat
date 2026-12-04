import { absoluteUrl } from "@/lib/site-url";
import type { SiteSettings } from "@/lib/types/site-settings";
import type { SeoFaq } from "@/content/seo/types";

function phoneE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("98")) return `+${digits}`;
  if (digits.startsWith("0")) return `+98${digits.slice(1)}`;
  return `+98${digits}`;
}

export function CleaningServiceJsonLd({ settings }: { settings: SiteSettings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    name: "چاره نظافت",
    url: absoluteUrl("/"),
    description: settings.metaDescription,
    telephone: phoneE164(settings.phone),
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: "تهران",
      containedInPlace: { "@type": "Country", name: "ایران" },
    },
    image: absoluteUrl("/brand/logo.jpg"),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** @deprecated Use CleaningServiceJsonLd */
export const LocalBusinessJsonLd = CleaningServiceJsonLd;

export function FaqPageJsonLd({ faqs }: { faqs: SeoFaq[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}