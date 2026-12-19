import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import matter from "gray-matter";
import { discoverSkills } from "./lib/discover-skills.js";
import {
  GITHUB_DEFAULT_BRANCH,
  GITHUB_REPO,
  REPO_ROOT,
} from "./lib/paths.js";
import { validateSkill } from "./lib/validate-skill.js";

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
  portal: unknown;
}

export interface Catalog {
  generatedAt: string;
  repository: string;
  defaultBranch: string;
  skills: CatalogSkill[];
  categories: string[];
}

async function main(): Promise<void> {
  const skills = await discoverSkills();
  const catalogSkills: CatalogSkill[] = [];

  for (const skill of skills) {
    const issues = await validateSkill(skill);
    if (issues.length > 0) {
      console.error("Catalog generation aborted — fix validation errors first.");
      for (const issue of issues) {
        console.error(`  • ${issue.path}: ${issue.message}`);
      }
      process.exit(1);
    }

    const skillContent = await readFile(skill.skillMdPath, "utf8");
    const parsed = matter(skillContent);
    const portal = JSON.parse(
      await readFile(skill.portalJsonPath, "utf8"),
    ) as unknown;

    const relativeSkillMd = skill.relativeSkillMd;
    catalogSkills.push({
      name: String(parsed.data.name),
      slug: skill.slug,
      category: skill.category,
      version: String(parsed.data.version),
      description: String(parsed.data.description),
      tags: parsed.data.tags as string[],
      safety_level: String(parsed.data.safety_level),
      platforms: parsed.data.platforms as string[],
      requires_approval:
        typeof parsed.data.requires_approval === "boolean"
          ? parsed.data.requires_approval
          : undefined,
      mcp_integrations: Array.isArray(parsed.data.mcp_integrations)
        ? (parsed.data.mcp_integrations as string[])
        : undefined,
      relativeSkillMd,
      githubViewUrl: `https://github.com/${GITHUB_REPO}/blob/${GITHUB_DEFAULT_BRANCH}/${relativeSkillMd}`,
      githubRawUrl: `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_DEFAULT_BRANCH}/${relativeSkillMd}`,
      skillMdBody: parsed.content.trim(),
      skillMdFull: skillContent.trimEnd(),
      portal,
    });
  }

  const categories = [...new Set(catalogSkills.map((s) => s.category))].sort();

  const catalog: Catalog = {
    generatedAt: new Date().toISOString(),
    repository: GITHUB_REPO,
    defaultBranch: GITHUB_DEFAULT_BRANCH,
    skills: catalogSkills,
    categories,
  };

  const outDir = join(REPO_ROOT, "portal", "public");
  await mkdir(outDir, { recursive: true });
  const outPath = join(outDir, "catalog.json");
  await writeFile(outPath, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
  console.log(`Wrote ${outPath} (${catalogSkills.length} skill(s)).`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});