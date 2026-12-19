export type Locale = "en" | "pt-BR";

export interface LocalizedString {
  en: string;
  "pt-BR": string;
}

export interface PortalMetadata {
  summary: LocalizedString;
  workflow_stages: {
    id: string;
    title: LocalizedString;
    description: LocalizedString;
  }[];
  guardrails: { text: LocalizedString }[];
  examples: { prompt: LocalizedString }[];
}

export interface CatalogSkill {
  name: string;
  slug: string;
  category: string;
  version: string;
  description: string;
  tags: string[];
  safety_level: string;
  platforms: string[];
  requires_approval?: boolean;
  mcp_integrations?: string[];
  relativeSkillMd: string;
  githubViewUrl: string;
  githubRawUrl: string;
  skillMdBody: string;
  skillMdFull: string;
  portal: PortalMetadata;
}

export interface Catalog {
  generatedAt: string;
  repository: string;
  defaultBranch: string;
  skills: CatalogSkill[];
  categories: string[];
}