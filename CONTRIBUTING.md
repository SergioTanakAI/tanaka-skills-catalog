# Contributing to Tanaka Skills Catalog

Thank you for helping improve this open-source skills catalog. All repository content—code, folder names, `SKILL.md` bodies, commits, and this guide—is **English-first**. User-facing README mirrors provide Portuguese (Brazil) translations under `docs/i18n/`.

## What makes a good skill?

1. **Clear purpose** — One primary job; describe when to use and when not to use.
2. **Safety** — Accurate `safety_level`, explicit guardrails in `portal.json`, and human approval for mutations.
3. **Structure** — Valid YAML frontmatter, companion `portal.json`, and actionable markdown body.
4. **No secrets** — Never commit API keys, tokens, or personal data.

## Folder layout

```
skills/<category>/<skill-slug>/
  SKILL.md      # Frontmatter + technical instructions for agents
  portal.json   # Bilingual summaries for the GitHub Pages portal
```

- `slug` must match the directory name (kebab-case).
- `category` must match the parent directory name (e.g. `finance`, `productivity`, `integrations`). When you add a **new** category, register display labels in `portal/src/i18n.ts` (`CATEGORY_LABELS`) for English and Portuguese (Brazil) so the portal sidebar and directory show the correct name.

## Frontmatter schema

Validated by `npm run validate` against `schemas/skill-frontmatter.schema.json`. Required fields include `name`, `slug`, `category`, `version`, `description`, `tags`, `safety_level`, `platforms`, `author`, and `license` (`MIT`).

## Portal metadata

`portal.json` is validated against `schemas/portal.schema.json`. Keep human-readable copy in **English and Portuguese (Brazil)**; avoid duplicating long technical steps that belong in `SKILL.md`.

## Development workflow

```bash
npm install
npm run validate
npm run sync-readme
npm run typecheck
npm run build
npm run preview   # optional local preview (after build)
```

`npm run sync-readme` updates the skills tables in `README.md` and `docs/i18n/README.pt-BR.md` between the `<!-- SKILLS_TABLE_START -->` / `<!-- SKILLS_TABLE_END -->` markers. Commit those updates with your skill changes.

## Pull requests

1. Fork and branch from `main` (e.g. `feat/my-skill`).
2. Add or update skills and run all npm scripts above with zero errors.
3. Describe safety implications and user approval requirements in the PR body.
4. Link related issues when applicable.

## Code of conduct

Be respectful and constructive. Maintainers may reject contributions that encourage unsafe automation, permanent data loss, or unclear guardrails.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).