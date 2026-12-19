import type { Locale, LocalizedString } from "./types";

export const UI: Record<
  Locale,
  Record<string, string>
> = {
  en: {
    title: "Tanaka Skills Catalog",
    subtitle:
      "Open-source Cursor agent skills with safety-first workflows and bilingual guides.",
    searchPlaceholder: "Search skills, tags, descriptions…",
    allCategories: "All categories",
    viewDetails: "View details",
    back: "Back to catalog",
    workflow: "Workflow stages",
    guardrails: "Safety guardrails",
    examples: "Example prompts",
    platforms: "Platforms",
    tags: "Tags",
    safety: "Safety level",
    version: "Version",
    viewOnGithub: "View SKILL.md on GitHub",
    viewRaw: "Raw SKILL.md",
    copySkill: "Copy SKILL.md",
    copied: "Copied!",
    copyFailed: "Copy failed — try raw link",
    repoLink: "GitHub repository",
    requiresApproval: "Requires explicit approval",
    noResults: "No skills match your filters.",
    loading: "Loading catalog…",
    loadError: "Could not load catalog.json",
    language: "Language",
  },
  "pt-BR": {
    title: "Tanaka Skills Catalog",
    subtitle:
      "Skills abertas para agentes Cursor, com fluxos seguros e guias bilíngues.",
    searchPlaceholder: "Buscar skills, tags, descrições…",
    allCategories: "Todas as categorias",
    viewDetails: "Ver detalhes",
    back: "Voltar ao catálogo",
    workflow: "Etapas do fluxo",
    guardrails: "Proteções de segurança",
    examples: "Exemplos de prompt",
    platforms: "Plataformas",
    tags: "Tags",
    safety: "Nível de segurança",
    version: "Versão",
    viewOnGithub: "Ver SKILL.md no GitHub",
    viewRaw: "SKILL.md bruto",
    copySkill: "Copiar SKILL.md",
    copied: "Copiado!",
    copyFailed: "Falha ao copiar — use o link bruto",
    repoLink: "Repositório no GitHub",
    requiresApproval: "Exige aprovação explícita",
    noResults: "Nenhuma skill corresponde aos filtros.",
    loading: "Carregando catálogo…",
    loadError: "Não foi possível carregar catalog.json",
    language: "Idioma",
  },
};

export function t(locale: Locale, key: string): string {
  return UI[locale][key] ?? UI.en[key] ?? key;
}

export function pickLocalized(locale: Locale, value: LocalizedString): string {
  return locale === "pt-BR" ? value["pt-BR"] : value.en;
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