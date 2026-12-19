import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { SKILLS_DIR } from "./paths.js";

export interface SkillLocation {
  category: string;
  slug: string;
  skillDir: string;
  skillMdPath: string;
  portalJsonPath: string;
  relativeSkillMd: string;
}

async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}

export async function discoverSkills(): Promise<SkillLocation[]> {
  const results: SkillLocation[] = [];

  if (!(await isDirectory(SKILLS_DIR))) {
    return results;
  }

  const categories = await readdir(SKILLS_DIR);
  for (const category of categories) {
    const categoryPath = join(SKILLS_DIR, category);
    if (!(await isDirectory(categoryPath))) continue;

    const slugs = await readdir(categoryPath);
    for (const slug of slugs) {
      const skillDir = join(categoryPath, slug);
      if (!(await isDirectory(skillDir))) continue;

      const skillMdPath = join(skillDir, "SKILL.md");
      const portalJsonPath = join(skillDir, "portal.json");
      const relativeSkillMd = `skills/${category}/${slug}/SKILL.md`;

      results.push({
        category,
        slug,
        skillDir,
        skillMdPath,
        portalJsonPath,
        relativeSkillMd,
      });
    }
  }

  results.sort((a, b) => {
    const cat = a.category.localeCompare(b.category);
    if (cat !== 0) return cat;
    return a.slug.localeCompare(b.slug);
  });

  return results;
}