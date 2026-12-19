import type { Locale } from "./types";
import { t, tPage } from "./i18n";

export function PaginationBar({
  locale,
  page,
  totalPages,
  onPageChange,
}: {
  locale: Locale;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination-bar" aria-label="Pagination">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label={t(locale, "prevPage")}
      >
        ←
      </button>
      <span className="mono">{tPage(locale, page, totalPages)}</span>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label={t(locale, "nextPage")}
      >
        →
      </button>
    </nav>
  );
}