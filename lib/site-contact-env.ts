import type { SiteSettings } from "@/lib/types/site-settings";

/** Liara/production overrides — when set, used site-wide (header, footer, schema, CTAs). */
export function applySiteContactEnv(settings: SiteSettings): SiteSettings {
  const phone = process.env.SITE_PHONE?.trim();
  const whatsapp = process.env.SITE_WHATSAPP?.trim();
  if (!phone && !whatsapp) return settings;
  return {
    ...settings,
    ...(phone ? { phone } : {}),
    ...(whatsapp ? { whatsapp } : {}),
  };
}