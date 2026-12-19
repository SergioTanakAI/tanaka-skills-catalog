import type { CatalogSkill, Locale } from "./types";
import { pickLocalized } from "./i18n";

function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export interface SkillSearchIndex {
  bySlug: Map<string, string>;
}

export function buildSearchIndex(
  skills: CatalogSkill[],
  locale: Locale,
): SkillSearchIndex {
  const bySlug = new Map<string, string>();
  for (const skill of skills) {
    const blob = normalizeForSearch(
      [
        skill.name,
        skill.slug,
        skill.description,
        skill.category,
        ...skill.tags,
        pickLocalized(locale, skill.portal.summary),
        skill.skillMdBody,
        skill.skillMdFull,
      ].join("\n"),
    );
    bySlug.set(skill.slug, blob);
  }
  return { bySlug };
}

export function skillMatchesQuery(
  index: SkillSearchIndex,
  slug: string,
  query: string,
): boolean {
  const q = normalizeForSearch(query);
  if (!q) return true;
  const hay = index.bySlug.get(slug);
  if (!hay) return false;
  const terms = q.split(" ").filter(Boolean);
  return terms.every((term) => hay.includes(term));
}