import { readFile } from "node:fs/promises";
import matter from "gray-matter";
import ajvModule from "ajv";
import addFormatsModule from "ajv-formats";
import skillSchema from "../../schemas/skill-frontmatter.schema.json" with {
  type: "json",
};
import portalSchema from "../../schemas/portal.schema.json" with {
  type: "json",
};
import type { SkillLocation } from "./discover-skills.js";

const Ajv = ajvModule.default;
const addFormats = addFormatsModule.default;
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const validateFrontmatter = ajv.compile(skillSchema);
const validatePortal = ajv.compile(portalSchema);

export interface ValidationIssue {
  path: string;
  message: string;
}

export async function validateSkill(
  skill: SkillLocation,
): Promise<ValidationIssue[]> {
  const issues: ValidationIssue[] = [];

  let skillContent: string;
  try {
    skillContent = await readFile(skill.skillMdPath, "utf8");
  } catch {
    issues.push({
      path: skill.relativeSkillMd,
      message: "Missing SKILL.md",
    });
    return issues;
  }

  const parsed = matter(skillContent);
  if (!parsed.data || Object.keys(parsed.data).length === 0) {
    issues.push({
      path: skill.relativeSkillMd,
      message: "YAML frontmatter is required",
    });
    return issues;
  }

  if (parsed.data.slug !== skill.slug) {
    issues.push({
      path: skill.relativeSkillMd,
      message: `Frontmatter slug "${String(parsed.data.slug)}" must match folder name "${skill.slug}"`,
    });
  }
  if (parsed.data.category !== skill.category) {
    issues.push({
      path: skill.relativeSkillMd,
      message: `Frontmatter category "${String(parsed.data.category)}" must match parent folder "${skill.category}"`,
    });
  }

  if (!validateFrontmatter(parsed.data)) {
    for (const err of validateFrontmatter.errors ?? []) {
      issues.push({
        path: skill.relativeSkillMd,
        message: `Frontmatter: ${err.instancePath || "/"} ${err.message}`,
      });
    }
  }

  let portalRaw: string;
  try {
    portalRaw = await readFile(skill.portalJsonPath, "utf8");
  } catch {
    issues.push({
      path: `${skill.relativeSkillMd.replace(/SKILL\.md$/, "")}portal.json`,
      message: "Missing portal.json companion file",
    });
    return issues;
  }

  let portalData: unknown;
  try {
    portalData = JSON.parse(portalRaw);
  } catch {
    issues.push({
      path: `skills/${skill.category}/${skill.slug}/portal.json`,
      message: "Invalid JSON",
    });
    return issues;
  }

  if (!validatePortal(portalData)) {
    for (const err of validatePortal.errors ?? []) {
      issues.push({
        path: `skills/${skill.category}/${skill.slug}/portal.json`,
        message: `portal.json: ${err.instancePath || "/"} ${err.message}`,
      });
    }
  }

  if (!skillContent.trim().includes("## ")) {
    issues.push({
      path: skill.relativeSkillMd,
      message: "SKILL.md body should include at least one markdown heading",
    });
  }

  return issues;
}