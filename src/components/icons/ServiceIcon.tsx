import {
  Bath,
  Droplets,
  Gauge,
  Settings2,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCategory } from "@/data/services";

const iconMap: Record<ServiceCategory["icon"], LucideIcon> = {
  droplets: Droplets,
  gauge: Gauge,
  wrench: Wrench,
  bath: Bath,
  waves: Waves,
  settings: Settings2,
};

type ServiceIconProps = {
  name: ServiceCategory["icon"];
  className?: string;
};

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
