import type { Locale, LocalizedString } from "./types";

export const UI: Record<Locale, Record<string, string>> = {
  en: {
    brand: "Tanaka Skills",
    repoSlug: "tanaka-skills-catalog",
    searchPlaceholder: "Search skills, slugs, tags, content…",
    searchAria: "Search catalog",
    shortcutHint: "Search",
    allSkills: "All skills",
    categories: "Categories",
    tags: "Tags",
    filterTagsPlaceholder: "Filter tags…",
    showMoreTags: "Show more",
    showFewerTags: "Show fewer",
    clearFilters: "Clear filters",
    activeFilters: "Active filters",
    filtersPanel: "Filters",
    resultCount: "{count} skill",
    resultCountPlural: "{count} skills",
    sortLabel: "Sort",
    sortName: "Name A–Z",
    sortCategory: "Category",
    sortRecent: "Recently added",
    viewList: "List",
    viewGrid: "Grid",
    pageSize: "Per page",
    pageOf: "Page {page} of {total}",
    prevPage: "Previous page",
    nextPage: "Next page",
    openSkill: "Open",
    copySlug: "Copy slug",
    slugCopied: "Slug copied",
    copyFailed: "Copy failed",
    emptyResults: "No skills match these filters.",
    resetFilters: "Reset filters",
    contributeTitle: "Growing the catalog",
    contributeBody:
      "This directory lists real skills from the repository. Add yours by following the contribution guide.",
    contributeCta: "Read CONTRIBUTING.md",
    loading: "Loading catalog…",
    loadError: "Could not load catalog.json",
    language: "Language",
    github: "GitHub",
    contributing: "Contributing",
    catalog: "Catalog",
    overview: "Overview",
    workflow: "Workflow stages",
    guardrails: "Safety guardrails",
    examples: "Example prompts",
    platforms: "Platforms",
    metadata: "Metadata",
    filePath: "File path",
    safety: "Safety level",
    version: "Version",
    viewOnGithub: "View on GitHub",
    viewRaw: "Raw SKILL.md",
    copySkill: "Copy SKILL.md",
    copied: "Copied",
    copySkillFailed: "Copy failed — use raw link",
    requiresApproval: "Requires explicit approval",
    tabGuide: "Guide",
    tabRaw: "Raw SKILL.md",
    onThisPage: "On this page",
    tableSummary: "Summary",
    tableSlug: "Slug",
    tableActions: "Actions",
  },
  "pt-BR": {
    brand: "Tanaka Skills",
    repoSlug: "tanaka-skills-catalog",
    searchPlaceholder: "Buscar skills, slugs, tags, conteúdo…",
    searchAria: "Buscar no catálogo",
    shortcutHint: "Buscar",
    allSkills: "Todas as skills",
    categories: "Categorias",
    tags: "Tags",
    filterTagsPlaceholder: "Filtrar tags…",
    showMoreTags: "Ver mais",
    showFewerTags: "Ver menos",
    clearFilters: "Limpar filtros",
    activeFilters: "Filtros ativos",
    filtersPanel: "Filtros",
    resultCount: "{count} skill",
    resultCountPlural: "{count} skills",
    sortLabel: "Ordenar",
    sortName: "Nome A–Z",
    sortCategory: "Categoria",
    sortRecent: "Adicionadas recentemente",
    viewList: "Lista",
    viewGrid: "Grade",
    pageSize: "Por página",
    pageOf: "Página {page} de {total}",
    prevPage: "Página anterior",
    nextPage: "Próxima página",
    openSkill: "Abrir",
    copySlug: "Copiar slug",
    slugCopied: "Slug copiado",
    copyFailed: "Falha ao copiar",
    emptyResults: "Nenhuma skill corresponde a estes filtros.",
    resetFilters: "Redefinir filtros",
    contributeTitle: "Expandindo o catálogo",
    contributeBody:
      "Este diretório lista skills reais do repositório. Adicione a sua seguindo o guia de contribuição.",
    contributeCta: "Ler CONTRIBUTING.md",
    loading: "Carregando catálogo…",
    loadError: "Não foi possível carregar catalog.json",
    language: "Idioma",
    github: "GitHub",
    contributing: "Contribuir",
    catalog: "Catálogo",
    overview: "Visão geral",
    workflow: "Etapas do fluxo",
    guardrails: "Proteções de segurança",
    examples: "Exemplos de prompt",
    platforms: "Plataformas",
    metadata: "Metadados",
    filePath: "Caminho do arquivo",
    safety: "Nível de segurança",
    version: "Versão",
    viewOnGithub: "Ver no GitHub",
    viewRaw: "SKILL.md bruto",
    copySkill: "Copiar SKILL.md",
    copied: "Copiado",
    copySkillFailed: "Falha ao copiar — use o link bruto",
    requiresApproval: "Exige aprovação explícita",
    tabGuide: "Guia",
    tabRaw: "SKILL.md bruto",
    onThisPage: "Nesta página",
    tableSummary: "Resumo",
    tableSlug: "Slug",
    tableActions: "Ações",
  },
};

/** Display labels for skill category slugs (sidebar facet & directory). */
export const CATEGORY_LABELS: Record<string, Record<Locale, string>> = {
  finance: { en: "Finance", "pt-BR": "Finanças" },
  productivity: { en: "Productivity", "pt-BR": "Produtividade" },
  integrations: { en: "Integrations", "pt-BR": "Integrações" },
};

export function t(locale: Locale, key: string): string {
  return UI[locale][key] ?? UI.en[key] ?? key;
}

export function tCount(locale: Locale, count: number): string {
  const tpl =
    count === 1 ? t(locale, "resultCount") : t(locale, "resultCountPlural");
  return tpl.replace("{count}", String(count));
}

export function tPage(
  locale: Locale,
  page: number,
  total: number,
): string {
  return t(locale, "pageOf")
    .replace("{page}", String(page))
    .replace("{total}", String(total));
}

export function pickLocalized(locale: Locale, value: LocalizedString): string {
  return locale === "pt-BR" ? value["pt-BR"] : value.en;
}

export function formatCategory(locale: Locale, category: string): string {
  const labeled = CATEGORY_LABELS[category]?.[locale];
  if (labeled) return labeled;
  return category
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function safetyLabel(locale: Locale, level: string): string {
  const map: Record<string, Record<Locale, string>> = {
    read_only: { en: "Read only", "pt-BR": "Somente leitura" },
    guided_mutations: {
      en: "Guided mutations",
      "pt-BR": "Mutações guiadas",
    },
    elevated_care: { en: "Elevated care", "pt-BR": "Cuidado elevado" },
  };
  return map[level]?.[locale] ?? level;
}