import { readFile, writeFile } from "node:fs/promises";
import matter from "gray-matter";
import { join } from "node:path";
import { discoverSkills } from "./lib/discover-skills.js";
import {
  GITHUB_DEFAULT_BRANCH,
  GITHUB_REPO,
  REPO_ROOT,
} from "./lib/paths.js";

const START = "<!-- SKILLS_TABLE_START -->";
const END = "<!-- SKILLS_TABLE_END -->";

function safetyBadge(level: string): string {
  switch (level) {
    case "read_only":
      return "read-only";
    case "guided_mutations":
      return "guided";
    case "elevated_care":
      return "elevated care";
    default:
      return level;
  }
}

async function buildTable(): Promise<string> {
  const skills = await discoverSkills();
  const lines = [
    START,
    "",
    "| Skill | Category | Version | Safety | Platforms | Link |",
    "| --- | --- | --- | --- | --- | --- |",
  ];

  for (const skill of skills) {
    const raw = await readFile(skill.skillMdPath, "utf8");
    const { data } = matter(raw);
    const name = String(data.name ?? skill.slug);
    const version = String(data.version ?? "—");
    const safety = safetyBadge(String(data.safety_level ?? "—"));
    const platforms = Array.isArray(data.platforms)
      ? (data.platforms as string[]).join(", ")
      : "—";
    const blob = `https://github.com/${GITHUB_REPO}/blob/${GITHUB_DEFAULT_BRANCH}/${skill.relativeSkillMd}`;
    lines.push(
      `| **${name}** | \`${skill.category}\` | ${version} | ${safety} | ${platforms} | [SKILL.md](${blob}) |`,
    );
  }

  lines.push("", END);
  return lines.join("\n");
}

async function patchReadme(readmePath: string): Promise<boolean> {
  const content = await readFile(readmePath, "utf8");
  if (!content.includes(START) || !content.includes(END)) {
    console.error(
      `${readmePath}: missing ${START} / ${END} markers — cannot sync table.`,
    );
    return false;
  }

  const tableBlock = await buildTable();
  const before = content.slice(0, content.indexOf(START));
  const after = content.slice(content.indexOf(END) + END.length);
  const next = `${before}${tableBlock}${after}`;

  if (next === content) {
    return true;
  }

  await writeFile(readmePath, next, "utf8");
  console.log(`Updated skills table in ${readmePath}`);
  return true;
}

async function main(): Promise<void> {
  const en = join(REPO_ROOT, "README.md");
  const pt = join(REPO_ROOT, "docs", "i18n", "README.pt-BR.md");

  const okEn = await patchReadme(en);
  const okPt = await patchReadme(pt);

  if (!okEn || !okPt) {
    process.exit(1);
  }

  console.log("README sync complete.");
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});