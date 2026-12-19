import type { CatalogSkill } from "./types";
import type { SkillSearchIndex } from "./searchIndex";
import { skillMatchesQuery } from "./searchIndex";

export interface FacetCounts {
  categories: Map<string, number>;
  tags: Map<string, number>;
}

function countFacets(skills: CatalogSkill[]): FacetCounts {
  const categories = new Map<string, number>();
  const tags = new Map<string, number>();
  for (const skill of skills) {
    categories.set(skill.category, (categories.get(skill.category) ?? 0) + 1);
    for (const tag of skill.tags) {
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    }
  }
  return { categories, tags };
}

/** Skills matching search + category (for tag facet counts). */
export function filterForTagFacet(
  skills: CatalogSkill[],
  index: SkillSearchIndex,
  q: string,
  category: string,
): CatalogSkill[] {
  return skills.filter((s) => {
    if (category !== "all" && s.category !== category) return false;
    return skillMatchesQuery(index, s.slug, q);
  });
}

/** Skills matching search + tag (for category facet counts). */
export function filterForCategoryFacet(
  skills: CatalogSkill[],
  index: SkillSearchIndex,
  q: string,
  tag: string,
): CatalogSkill[] {
  return skills.filter((s) => {
    if (tag && !s.tags.includes(tag)) return false;
    return skillMatchesQuery(index, s.slug, q);
  });
}

export function computeCategoryCounts(
  skills: CatalogSkill[],
  index: SkillSearchIndex,
  q: string,
  tag: string,
): Map<string, number> {
  return countFacets(filterForCategoryFacet(skills, index, q, tag)).categories;
}

export function computeTagCounts(
  skills: CatalogSkill[],
  index: SkillSearchIndex,
  q: string,
  category: string,
): Map<string, number> {
  return countFacets(filterForTagFacet(skills, index, q, category)).tags;
}

export function filterSkills(
  skills: CatalogSkill[],
  index: SkillSearchIndex,
  q: string,
  category: string,
  tag: string,
): CatalogSkill[] {
  return skills.filter((s) => {
    if (category !== "all" && s.category !== category) return false;
    if (tag && !s.tags.includes(tag)) return false;
    return skillMatchesQuery(index, s.slug, q);
  });
}

export function sortSkills(
  skills: CatalogSkill[],
  sort: "name" | "category" | "recent",
  catalogOrder: Map<string, number>,
): CatalogSkill[] {
  const copy = [...skills];
  copy.sort((a, b) => {
    if (sort === "category") {
      const c = a.category.localeCompare(b.category);
      if (c !== 0) return c;
      return a.name.localeCompare(b.name);
    }
    if (sort === "recent") {
      return (catalogOrder.get(b.slug) ?? 0) - (catalogOrder.get(a.slug) ?? 0);
    }
    return a.name.localeCompare(b.name);
  });
  return copy;
}

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number,
): { items: T[]; totalPages: number } {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    totalPages,
  };
}