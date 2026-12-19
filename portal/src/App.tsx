import { useCallback, useEffect, useMemo, useState } from "react";
import type { Catalog, CatalogSkill, Locale } from "./types";
import { t } from "./i18n";
import { buildSearchIndex } from "./searchIndex";
import {
  computeCategoryCounts,
  computeTagCounts,
  filterSkills,
  paginate,
  sortSkills,
} from "./facets";
import {
  readUrlState,
  writeUrlState,
  type PortalUrlState,
  type SortKey,
  type ViewMode,
} from "./urlState";
import { Header } from "./Header";
import { FilterRail } from "./FilterRail";
import { ActiveFilters } from "./ActiveFilters";
import { DirectoryToolbar } from "./DirectoryToolbar";
import { SkillDirectory } from "./SkillDirectory";
import { SkillDetailView } from "./SkillDetailView";
import { ContributeStrip } from "./ContributeStrip";
import { PaginationBar } from "./PaginationBar";

const LOCALE_KEY = "tanaka-skills-catalog-locale";

function readLocale(): Locale {
  const saved = localStorage.getItem(LOCALE_KEY);
  if (saved === "pt-BR" || saved === "en") return saved;
  if (navigator.language.toLowerCase().startsWith("pt")) return "pt-BR";
  return "en";
}

function hasActiveFilters(state: PortalUrlState): boolean {
  return (
    state.q.trim() !== "" ||
    state.category !== "all" ||
    !!state.tag ||
    state.page > 1
  );
}

export function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [locale, setLocale] = useState<Locale>(() => readLocale());
  const [urlState, setUrlState] = useState<PortalUrlState>(() => readUrlState());
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    fetch(`${base}catalog.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<Catalog>;
      })
      .then(setCatalog)
      .catch(() => setError(t(locale, "loadError")));
  }, [locale]);

  useEffect(() => {
    localStorage.setItem(LOCALE_KEY, locale);
  }, [locale]);

  useEffect(() => {
    const onPop = () => setUrlState(readUrlState());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const patchUrl = useCallback(
    (patch: Partial<PortalUrlState>, mode: "replace" | "push" = "replace") => {
      setUrlState((prev) => {
        const next: PortalUrlState = {
          ...prev,
          ...patch,
        };
        if (
          patch.q !== undefined ||
          patch.category !== undefined ||
          patch.tag !== undefined ||
          patch.sort !== undefined ||
          patch.pageSize !== undefined
        ) {
          next.page = patch.page ?? 1;
        }
        writeUrlState(next, mode);
        return next;
      });
    },
    [],
  );

  const catalogOrder = useMemo(() => {
    const map = new Map<string, number>();
    catalog?.skills.forEach((s, i) => map.set(s.slug, i));
    return map;
  }, [catalog]);

  const searchIndex = useMemo(() => {
    if (!catalog) return null;
    return buildSearchIndex(catalog.skills, locale);
  }, [catalog, locale]);

  const categoryCounts = useMemo(() => {
    if (!catalog || !searchIndex) return new Map<string, number>();
    return computeCategoryCounts(
      catalog.skills,
      searchIndex,
      urlState.q,
      urlState.tag,
    );
  }, [catalog, searchIndex, urlState.q, urlState.tag]);

  const tagCounts = useMemo(() => {
    if (!catalog || !searchIndex) return new Map<string, number>();
    return computeTagCounts(
      catalog.skills,
      searchIndex,
      urlState.q,
      urlState.category,
    );
  }, [catalog, searchIndex, urlState.q, urlState.category]);

  const filteredSorted = useMemo(() => {
    if (!catalog || !searchIndex) return [];
    const filtered = filterSkills(
      catalog.skills,
      searchIndex,
      urlState.q,
      urlState.category,
      urlState.tag,
    );
    return sortSkills(filtered, urlState.sort, catalogOrder);
  }, [catalog, searchIndex, urlState, catalogOrder]);

  const { items: pageItems, totalPages } = useMemo(
    () => paginate(filteredSorted, urlState.page, urlState.pageSize),
    [filteredSorted, urlState.page, urlState.pageSize],
  );

  useEffect(() => {
    if (urlState.page > totalPages) {
      patchUrl({ page: totalPages });
    }
  }, [urlState.page, totalPages, patchUrl]);

  const selectedSkill: CatalogSkill | undefined = useMemo(() => {
    if (!urlState.skill || !catalog) return undefined;
    return catalog.skills.find((s) => s.slug === urlState.skill);
  }, [catalog, urlState.skill]);

  useEffect(() => {
    if (urlState.skill && catalog && !selectedSkill) {
      patchUrl({ skill: null });
    }
  }, [urlState.skill, catalog, selectedSkill, patchUrl]);

  const openSkill = useCallback(
    (slug: string) => {
      patchUrl({ skill: slug }, "push");
      setMobileFiltersOpen(false);
    },
    [patchUrl],
  );

  const closeSkill = useCallback(() => {
    patchUrl({ skill: null }, "push");
  }, [patchUrl]);

  const clearAllFilters = useCallback(() => {
    patchUrl({
      q: "",
      category: "all",
      tag: "",
      page: 1,
      skill: null,
    });
  }, [patchUrl]);

  if (error) {
    return (
      <div className="app-shell">
        <p className="state-message">{error}</p>
      </div>
    );
  }

  if (!catalog || !searchIndex) {
    return (
      <div className="app-shell">
        <p className="state-message">{t(locale, "loading")}</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header
        locale={locale}
        onLocaleChange={setLocale}
        query={urlState.q}
        onQueryChange={(q) => patchUrl({ q, skill: null })}
        onOpenFilters={() => setMobileFiltersOpen(true)}
        showFilterButton={!urlState.skill}
      />

      {selectedSkill ? (
        <main className="workspace workspace--detail">
          <SkillDetailView
            locale={locale}
            skill={selectedSkill}
            onNavigateCatalog={closeSkill}
            onNavigateCategory={(category) => {
              patchUrl({
                skill: null,
                category,
                page: 1,
              });
            }}
          />
        </main>
      ) : (
        <section className="workspace">
          <div className="workspace__layout">
            <div className="filter-rail--desktop">
              <FilterRail
                locale={locale}
                totalSkills={catalog.skills.length}
                categories={catalog.categories}
                categoryCounts={categoryCounts}
                tagCounts={tagCounts}
                activeCategory={urlState.category}
                activeTag={urlState.tag}
                onCategoryChange={(category) =>
                  patchUrl({ category, page: 1, skill: null })
                }
                onTagChange={(tag) => patchUrl({ tag, page: 1, skill: null })}
              />
            </div>

            <FilterRail
              locale={locale}
              totalSkills={catalog.skills.length}
              categories={catalog.categories}
              categoryCounts={categoryCounts}
              tagCounts={tagCounts}
              activeCategory={urlState.category}
              activeTag={urlState.tag}
              onCategoryChange={(category) => {
                patchUrl({ category, page: 1, skill: null });
                setMobileFiltersOpen(false);
              }}
              onTagChange={(tag) => {
                patchUrl({ tag, page: 1, skill: null });
                setMobileFiltersOpen(false);
              }}
              mobileOpen={mobileFiltersOpen}
              onMobileClose={() => setMobileFiltersOpen(false)}
            />

            <div className="workspace__main">
              <ActiveFilters
                locale={locale}
                query={urlState.q}
                category={urlState.category}
                tag={urlState.tag}
                onClearQuery={() => patchUrl({ q: "", page: 1 })}
                onClearCategory={() =>
                  patchUrl({ category: "all", page: 1 })
                }
                onClearTag={() => patchUrl({ tag: "", page: 1 })}
                onClearAll={clearAllFilters}
              />

              <DirectoryToolbar
                locale={locale}
                total={filteredSorted.length}
                sort={urlState.sort}
                view={urlState.view}
                page={Math.min(urlState.page, totalPages)}
                totalPages={totalPages}
                pageSize={urlState.pageSize}
                onSortChange={(sort: SortKey) => patchUrl({ sort, page: 1 })}
                onViewChange={(view: ViewMode) => patchUrl({ view })}
                onPageChange={(page) => patchUrl({ page })}
                onPageSizeChange={(pageSize) =>
                  patchUrl({
                    pageSize,
                    page: 1,
                  })
                }
              />

              {filteredSorted.length === 0 ? (
                <div className="empty-state">
                  <p>{t(locale, "emptyResults")}</p>
                  {hasActiveFilters(urlState) ? (
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={clearAllFilters}
                    >
                      {t(locale, "resetFilters")}
                    </button>
                  ) : null}
                </div>
              ) : (
                <SkillDirectory
                  locale={locale}
                  skills={pageItems}
                  view={urlState.view}
                  onOpenSkill={openSkill}
                />
              )}

              <PaginationBar
                locale={locale}
                page={Math.min(urlState.page, totalPages)}
                totalPages={totalPages}
                onPageChange={(page) => patchUrl({ page })}
              />

              <ContributeStrip locale={locale} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}