export type ServiceCategory = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: "droplets" | "gauge" | "wrench" | "bath" | "waves" | "settings";
  items: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "drain-unblocking",
    title: "Drain Unblocking & Clearing",
    shortDescription:
      "Fast, careful clearing of blocked drains and pipes in kitchens, bathrooms, and outdoor areas.",
    description:
      "Restore proper drainage with professional unblocking for sinks, showers, floor drains, gullies, and external lines.",
    icon: "droplets",
    items: [
      "Blocked drains and pipes",
      "Kitchen sink unblocking",
      "Bathroom and shower drain clearing",
      "Floor drain cleaning",
      "Gully and external drain clearing",
    ],
  },
  {
    slug: "high-pressure-jetting",
    title: "High-Pressure Water Jetting",
    shortDescription:
      "Powerful jetting to remove grease, sludge, and stubborn blockages from drainage lines.",
    description:
      "High-pressure water jetting helps clear heavy buildup and flush pipes for improved flow and cleaner drainage systems.",
    icon: "gauge",
    items: [
      "High-pressure drain cleaning",
      "Removal of grease and sludge buildup",
      "Heavy blockage removal",
      "Pipe flushing and cleaning",
    ],
  },
  {
    slug: "plumbing-repairs",
    title: "Plumbing Repairs & Maintenance",
    shortDescription:
      "Reliable repairs for leaks, burst pipes, taps, toilets, and everyday plumbing issues.",
    description:
      "Keep your plumbing system working properly with practical repairs and maintenance for residential and commercial properties.",
    icon: "wrench",
    items: [
      "Leaking pipe repairs",
      "Burst pipe repairs",
      "Faucet and tap repairs",
      "Toilet repairs",
      "Pipe replacement",
    ],
  },
  {
    slug: "toilet-bathroom",
    title: "Toilet & Bathroom Plumbing",
    shortDescription:
      "Targeted solutions for blocked toilets, bathroom drainage, and fixture plumbing problems.",
    description:
      "From blocked toilets to shower drainage and bathroom fittings, we help restore comfort and proper water flow.",
    icon: "bath",
    items: [
      "Blocked toilet unblocking",
      "Toilet installation and replacement",
      "Shower and bathtub drainage",
      "Bathroom plumbing repairs",
    ],
  },
  {
    slug: "sewer-drainage",
    title: "Sewer & Drainage Services",
    shortDescription:
      "Maintenance and clearing for sewer lines, manholes, stormwater drains, and septic blockages.",
    description:
      "Support for larger drainage systems, including sewer cleaning, stormwater clearing, and ongoing drainage maintenance.",
    icon: "waves",
    items: [
      "Sewer line cleaning",
      "Manhole cleaning",
      "Stormwater drain clearing",
      "Drainage system maintenance",
      "Septic line blockage clearing",
    ],
  },
  {
    slug: "plumbing-installation",
    title: "Plumbing Installation",
    shortDescription:
      "Installation of water pipes, drainage lines, sinks, faucets, and plumbing upgrades.",
    description:
      "Professional installation work for new fittings and system upgrades that support reliable water and drainage performance.",
    icon: "settings",
    items: [
      "Water pipe installation",
      "Drainage pipe installation",
      "Sink and faucet installation",
      "Plumbing system upgrades",
    ],
  },
];

export const serviceOptions = serviceCategories.map((service) => ({
  value: service.title,
  label: service.title,
}));

export function getServiceBySlug(slug: string) {
  return serviceCategories.find((service) => service.slug === slug);
}
