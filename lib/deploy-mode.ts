/** Vercel preview = JSON only. Liara production = Prisma + disk DB. */

export function isStaticPreview(): boolean {
  return (
    process.env.DATA_SOURCE === "static" ||
    process.env.NEXT_PUBLIC_STATIC_SITE === "true"
  );
}

export function isDatabaseMode(): boolean {
  return !isStaticPreview();
}