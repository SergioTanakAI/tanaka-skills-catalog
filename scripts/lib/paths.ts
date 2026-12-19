import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = join(__dirname, "..", "..");
export const SKILLS_DIR = join(REPO_ROOT, "skills");

export const GITHUB_REPO = "SergioTanakAI/tanaka-skills-catalog";
export const GITHUB_DEFAULT_BRANCH = "main";
export const PAGES_BASE_URL =
  "https://sergiotanakai.github.io/tanaka-skills-catalog/";