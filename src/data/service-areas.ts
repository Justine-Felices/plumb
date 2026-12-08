export const serviceAreaGroups = [
  {
    label: "Kuala Lumpur areas",
    areas: [
      "Kuala Lumpur",
      "Mont Kiara",
      "Cheras",
      "Ampang",
      "Batu Caves",
    ],
  },
  {
    label: "Selangor areas",
    areas: [
      "Petaling Jaya",
      "Damansara",
      "Shah Alam",
      "Klang",
      "Sungai Buloh",
      "Rawang",
    ],
  },
] as const;

export const serviceAreas = serviceAreaGroups.flatMap(
  (group) => group.areas,
);

export const serviceAreasIntro =
  "We cover key residential and commercial locations across Kuala Lumpur and Selangor, helping homes and businesses restore proper plumbing and drainage flow.";
