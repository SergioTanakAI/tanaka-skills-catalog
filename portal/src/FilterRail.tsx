import { useMemo, useState } from "react";
import type { Locale } from "./types";
import { formatCategory, t } from "./i18n";
import { IconClose } from "./icons";

const TAG_PREVIEW = 12;

export interface FilterRailProps {
  locale: Locale;
  totalSkills: number;
  categories: string[];
  categoryCounts: Map<string, number>;
  tagCounts: Map<string, number>;
  activeCategory: string;
  activeTag: string;
  onCategoryChange: (category: string) => void;
  onTagChange: (tag: string) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function FilterRail({
  locale,
  totalSkills,
  categories,
  categoryCounts,
  tagCounts,
  activeCategory,
  activeTag,
  onCategoryChange,
  onTagChange,
  mobileOpen,
  onMobileClose,
}: FilterRailProps) {
  const [tagFilter, setTagFilter] = useState("");
  const [tagsExpanded, setTagsExpanded] = useState(false);

  const sortedTags = useMemo(() => {
    return [...tagCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, [tagCounts]);

  const filteredTags = useMemo(() => {
    const q = tagFilter.trim().toLowerCase();
    if (!q) return sortedTags;
    return sortedTags.filter((tag) => tag.toLowerCase().includes(q));
  }, [sortedTags, tagFilter]);

  const visibleTags =
    tagsExpanded || tagFilter ? filteredTags : filteredTags.slice(0, TAG_PREVIEW);

  const panel = (
    <aside className="filter-rail" aria-label={t(locale, "categories")}>
      {onMobileClose ? (
        <p className="filter-rail__mobile-head">
          <span>{t(locale, "filtersPanel")}</span>
          <button
            type="button"
            className="btn btn--ghost btn--icon"
            onClick={onMobileClose}
            aria-label="Close filters"
          >
            <IconClose />
          </button>
        </p>
      ) : null}

      <section className="facet">
        <h2 className="facet__title">{t(locale, "categories")}</h2>
        <ul className="facet__list">
          <li>
            <button
              type="button"
              className={`facet__btn${activeCategory === "all" ? " is-active" : ""}`}
              onClick={() => onCategoryChange("all")}
            >
              <span>{t(locale, "allSkills")}</span>
              <span className="facet__count mono">{totalSkills}</span>
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                className={`facet__btn${activeCategory === cat ? " is-active" : ""}`}
                onClick={() => onCategoryChange(cat)}
              >
                <span>{formatCategory(locale, cat)}</span>
                <span className="facet__count mono">
                  {categoryCounts.get(cat) ?? 0}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="facet">
        <h2 className="facet__title">{t(locale, "tags")}</h2>
        <input
          type="search"
          className="facet__tag-search"
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
          placeholder={t(locale, "filterTagsPlaceholder")}
          aria-label={t(locale, "filterTagsPlaceholder")}
        />
        <ul className="facet__list facet__list--tags">
          <li>
            <button
              type="button"
              className={`facet__btn${!activeTag ? " is-active" : ""}`}
              onClick={() => onTagChange("")}
            >
              <span>{t(locale, "allSkills")}</span>
            </button>
          </li>
          {visibleTags.map((tag) => (
            <li key={tag}>
              <button
                type="button"
                className={`facet__btn${activeTag === tag ? " is-active" : ""}`}
                onClick={() => onTagChange(tag)}
              >
                <span className="mono">{tag}</span>
                <span className="facet__count mono">
                  {tagCounts.get(tag) ?? 0}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {filteredTags.length > TAG_PREVIEW && !tagFilter ? (
          <button
            type="button"
            className="facet__more"
            onClick={() => setTagsExpanded((v) => !v)}
          >
            {tagsExpanded
              ? t(locale, "showFewerTags")
              : t(locale, "showMoreTags")}
          </button>
        ) : null}
      </section>
    </aside>
  );

  if (onMobileClose) {
    return (
      <div
        className={`filter-drawer${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="filter-drawer__backdrop"
          onClick={onMobileClose}
          aria-label="Close filters"
        />
        {panel}
      </div>
    );
  }

  return panel;
}