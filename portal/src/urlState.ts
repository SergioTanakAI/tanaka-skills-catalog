export type ViewMode = "list" | "grid";
export type SortKey = "name" | "category" | "recent";

export interface PortalUrlState {
  q: string;
  category: string;
  tag: string;
  sort: SortKey;
  view: ViewMode;
  page: number;
  pageSize: number;
  skill: string | null;
}

export const DEFAULT_PAGE_SIZE = 25;

const VALID_SORT: SortKey[] = ["name", "category", "recent"];
const VALID_VIEW: ViewMode[] = ["list", "grid"];
const PAGE_SIZES = [25, 50, 100] as const;

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function readUrlState(): PortalUrlState {
  const params = new URLSearchParams(window.location.search);
  const sortRaw = params.get("sort") ?? "name";
  const sort = VALID_SORT.includes(sortRaw as SortKey)
    ? (sortRaw as SortKey)
    : "name";
  const viewRaw = params.get("view") ?? "list";
  const view = VALID_VIEW.includes(viewRaw as ViewMode)
    ? (viewRaw as ViewMode)
    : "list";
  const pageSizeRaw = parsePositiveInt(params.get("pageSize"), DEFAULT_PAGE_SIZE);
  const pageSize = (PAGE_SIZES as readonly number[]).includes(pageSizeRaw)
    ? pageSizeRaw
    : DEFAULT_PAGE_SIZE;

  return {
    q: params.get("q") ?? "",
    category: params.get("category") ?? "all",
    tag: params.get("tag") ?? "",
    sort,
    view,
    page: parsePositiveInt(params.get("page"), 1),
    pageSize,
    skill: params.get("skill"),
  };
}

export function writeUrlState(
  state: PortalUrlState,
  mode: "replace" | "push" = "replace",
): void {
  const params = new URLSearchParams();
  const trimmedQ = state.q.trim();
  if (trimmedQ) params.set("q", trimmedQ);
  if (state.category && state.category !== "all") {
    params.set("category", state.category);
  }
  if (state.tag) params.set("tag", state.tag);
  if (state.sort !== "name") params.set("sort", state.sort);
  if (state.view !== "list") params.set("view", state.view);
  if (state.page > 1) params.set("page", String(state.page));
  if (state.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set("pageSize", String(state.pageSize));
  }
  if (state.skill) params.set("skill", state.skill);

  const search = params.toString();
  const url = `${window.location.pathname}${search ? `?${search}` : ""}`;

  if (mode === "push") {
    window.history.pushState(null, "", url);
  } else {
    window.history.replaceState(null, "", url);
  }
}

export function pageSizeOptions(): readonly number[] {
  return PAGE_SIZES;
}