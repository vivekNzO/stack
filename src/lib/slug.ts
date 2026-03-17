/**
 * Generate a URL-friendly slug from title and company.
 * e.g. "Senior Frontend Engineer" + "Acme Corp" → "senior-frontend-engineer-acme-corp"
 */
export function slugify(title: string, company: string): string {
  const combined = `${title} ${company}`.toLowerCase();
  return combined
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Ensure slug is unique by appending a short suffix if needed.
 */
export function makeUniqueSlug(
  baseSlug: string,
  existingSlugs: string[]
): string {
  let slug = baseSlug;
  let n = 1;
  const set = new Set(existingSlugs);
  while (set.has(slug)) {
    slug = `${baseSlug}-${n}`;
    n++;
  }
  return slug;
}
