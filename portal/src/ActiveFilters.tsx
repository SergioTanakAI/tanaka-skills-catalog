import type { Locale } from "./types";
import { formatCategory, t } from "./i18n";
import { IconClose } from "./icons";

export interface ActiveFiltersProps {
  locale: Locale;
  query: string;
  category: string;
  tag: string;
  onClearQuery: () => void;
  onClearCategory: () => void;
  onClearTag: () => void;
  onClearAll: () => void;
}

export function ActiveFilters({
  locale,
  query,
  category,
  tag,
  onClearQuery,
  onClearCategory,
  onClearTag,
  onClearAll,
}: ActiveFiltersProps) {
  const hasFilters =
    query.trim() !== "" || (category !== "all" && category !== "") || !!tag;

  if (!hasFilters) return null;

  return (
    <div className="active-filters" role="region" aria-label={t(locale, "activeFilters")}>
      <ul className="active-filters__chips">
        {query.trim() ? (
          <li>
            <FilterChip
              label={`"${query.trim()}"`}
              onRemove={onClearQuery}
            />
          </li>
        ) : null}
        {category !== "all" ? (
          <li>
            <FilterChip
              label={formatCategory(locale, category)}
              onRemove={onClearCategory}
            />
          </li>
        ) : null}
        {tag ? (
          <li>
            <FilterChip label={tag} mono onRemove={onClearTag} />
          </li>
        ) : null}
      </ul>
      <button type="button" className="active-filters__clear" onClick={onClearAll}>
        {t(locale, "clearFilters")}
      </button>
    </div>
  );
}

function FilterChip({
  label,
  mono,
  onRemove,
}: {
  label: string;
  mono?: boolean;
  onRemove: () => void;
}) {
  return (
    <span className={`filter-chip${mono ? " mono" : ""}`}>
      {label}
      <button type="button" onClick={onRemove} aria-label="Remove filter">
        <IconClose />
      </button>
    </span>
  );
}