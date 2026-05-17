/** Helpers to prefer migrated Pivot Travels static content over legacy CMS template data. */

const LEGACY_CLIENT_TITLES = [
  "damac",
  "emaar",
  "dubai holdings",
  "nakheel",
  "majid al futtaim",
  "meraas",
  "dubai properties",
];

const LEGACY_AGENCY_TITLES = [
  "dubai economy",
  "gdrfa",
  "ministry of human resources",
  "abu dhabi ded",
  "federal authority",
  "dmcc",
  "jafza",
  "rak ftz",
  "mohr",
];

export function isLegacyClientData(
  items: { title: string }[] | null | undefined
): boolean {
  if (!items?.length) return false;
  return items.some((item) =>
    LEGACY_CLIENT_TITLES.some((legacy) => item.title.toLowerCase().includes(legacy))
  );
}

export function isLegacyAgencyData(
  items: { title: string }[] | null | undefined
): boolean {
  if (!items?.length) return false;
  return items.some((item) =>
    LEGACY_AGENCY_TITLES.some((legacy) => item.title.toLowerCase().includes(legacy))
  );
}
