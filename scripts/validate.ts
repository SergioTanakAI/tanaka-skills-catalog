import { discoverSkills } from "./lib/discover-skills.js";
import { validateSkill } from "./lib/validate-skill.js";

async function main(): Promise<void> {
  const skills = await discoverSkills();
  if (skills.length === 0) {
    console.error("No skills found under skills/");
    process.exit(1);
  }

  const allIssues: { path: string; message: string }[] = [];
  for (const skill of skills) {
    const issues = await validateSkill(skill);
    allIssues.push(...issues);
  }

  if (allIssues.length > 0) {
    console.error("Validation failed:\n");
    for (const issue of allIssues) {
      console.error(`  • ${issue.path}: ${issue.message}`);
    }
    process.exit(1);
  }

  console.log(`Validated ${skills.length} skill(s) successfully.`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});