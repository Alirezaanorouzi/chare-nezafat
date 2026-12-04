import type { Metadata } from "next";
import { ServiceLandingView } from "@/components/seo/ServiceLandingView";
import { serviceLandingMetadata } from "@/lib/seo/landing-metadata";

const SLUG = "nazafat-ba-az-tavallod";

export function generateMetadata(): Metadata {
  return serviceLandingMetadata(SLUG);
}

export default function Page() {
  return <ServiceLandingView slug={SLUG} />;
}