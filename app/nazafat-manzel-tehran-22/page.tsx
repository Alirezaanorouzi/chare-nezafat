import type { Metadata } from "next";
import { AreaLandingView } from "@/components/seo/AreaLandingView";
import { areaLandingMetadata } from "@/lib/seo/area-metadata";

const SLUG = "nazafat-manzel-tehran-22";

export function generateMetadata(): Metadata {
  return areaLandingMetadata(SLUG);
}

export default function Page() {
  return <AreaLandingView slug={SLUG} />;
}