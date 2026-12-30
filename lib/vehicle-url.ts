const yearPattern = /^(?:19|20)\d{2}$/;

export function vehicleUrlSlug(slug: string, year?: number | string | null): string {
  const cleanSlug = slug.replace(/^(?:19|20)\d{2}-/, "").replace(/-(?:19|20)\d{2}$/, "");
  const cleanYear = String(year ?? "").trim();

  return yearPattern.test(cleanYear) ? `${cleanSlug}-${cleanYear}` : slug;
}

export function vehicleSlugLookup(slug: string): { lookupSlug: string; year: number | null } {
  const match = slug.match(/-(19|20)\d{2}$/);
  const year = match ? Number(match[0].slice(1)) : null;
  const lookupSlug = slug.replace(/^(?:19|20)\d{2}-/, "").replace(/-(?:19|20)\d{2}$/, "");

  return { lookupSlug, year };
}
