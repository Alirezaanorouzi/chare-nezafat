import {
  Building2,
  GlassWater,
  Hammer,
  Home,
  Sparkles,
  Layers,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  home: Home,
  stairs: Layers,
  building: Building2,
  sparkles: Sparkles,
  hammer: Hammer,
  glass: GlassWater,
};

export function CategoryIcon({
  iconKey,
  className,
}: {
  iconKey: string;
  className?: string;
}) {
  const Icon = map[iconKey] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}