import type { Locale } from "./types";
import { t, tCount, tPage } from "./i18n";
import type { SortKey, ViewMode } from "./urlState";
import { pageSizeOptions } from "./urlState";
import { IconGrid, IconList } from "./icons";

export interface DirectoryToolbarProps {
  locale: Locale;
  total: number;
  sort: SortKey;
  view: ViewMode;
  page: number;
  totalPages: number;
  pageSize: number;
  onSortChange: (sort: SortKey) => void;
  onViewChange: (view: ViewMode) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function DirectoryToolbar({
  locale,
  total,
  sort,
  view,
  page,
  totalPages,
  pageSize,
  onSortChange,
  onViewChange,
  onPageChange,
  onPageSizeChange,
}: DirectoryToolbarProps) {
  return (
    <div className="dir-toolbar">
      <p className="dir-toolbar__count mono">{tCount(locale, total)}</p>

      <div className="dir-toolbar__controls">
        <label className="dir-toolbar__field">
          <span className="dir-toolbar__label">{t(locale, "sortLabel")}</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
          >
            <option value="name">{t(locale, "sortName")}</option>
            <option value="category">{t(locale, "sortCategory")}</option>
            <option value="recent">{t(locale, "sortRecent")}</option>
          </select>
        </label>

        <div className="view-toggle" role="group" aria-label="View density">
          <button
            type="button"
            className={view === "list" ? "is-active" : ""}
            onClick={() => onViewChange("list")}
            title={t(locale, "viewList")}
          >
            <IconList />
            <span className="sr-only">{t(locale, "viewList")}</span>
          </button>
          <button
            type="button"
            className={view === "grid" ? "is-active" : ""}
            onClick={() => onViewChange("grid")}
            title={t(locale, "viewGrid")}
          >
            <IconGrid />
            <span className="sr-only">{t(locale, "viewGrid")}</span>
          </button>
        </div>

        <label className="dir-toolbar__field">
          <span className="dir-toolbar__label">{t(locale, "pageSize")}</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            {pageSizeOptions().map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <div className="pagination mono">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label={t(locale, "prevPage")}
          >
            ←
          </button>
          <span>{tPage(locale, page, totalPages)}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label={t(locale, "nextPage")}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}