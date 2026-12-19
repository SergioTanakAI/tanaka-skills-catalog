# Tanaka Skills Catalog

**Language / Idioma:** [English](README.md) · [Português (Brasil)](docs/i18n/README.pt-BR.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/ci.yml/badge.svg)](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/ci.yml)
[![GitHub Pages](https://img.shields.io/badge/catalog-live-3d9cf5)](https://sergiotanakai.github.io/tanaka-skills-catalog/)

Curated, safety-first **Cursor agent skills** with strict validation, bilingual documentation, and a static catalog portal.

**Browse the live catalog:** [https://sergiotanakai.github.io/tanaka-skills-catalog/](https://sergiotanakai.github.io/tanaka-skills-catalog/)

## Features

- Categorized skills under `skills/<category>/<skill-slug>/`
- Machine-readable `SKILL.md` frontmatter plus human-friendly `portal.json`
- `npm run validate` — JSON Schema checks for every skill
- `npm run sync-readme` — keeps README skill tables in sync
- GitHub Actions CI on pull requests and `main`
- GitHub Pages deploy on every push to `main`

### Publish the catalog (one-time, repo admin)

Until GitHub Pages is enabled, the deploy workflow will fail with `Get Pages site failed`. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**, then re-run [Deploy GitHub Pages](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/pages.yml). Details: [docs/GITHUB_PAGES.md](docs/GITHUB_PAGES.md).

## Installation & usage

### Use a skill in Cursor

1. Open the [catalog](https://sergiotanakai.github.io/tanaka-skills-catalog/) or the table below.
2. Copy **SKILL.md** (portal button) or open the file on GitHub.
3. In Cursor, add the skill to your project (for example under `.cursor/skills/` or your team's skills path) following [Cursor skills documentation](https://docs.cursor.com/context/skills).
4. Invoke the skill in chat when the scenario matches the skill's **When to use** section.

### Develop locally

```bash
git clone https://github.com/SergioTanakAI/tanaka-skills-catalog.git
cd tanaka-skills-catalog
npm install
npm run validate
npm run sync-readme
npm run typecheck
npm run build
npm run preview
```

Local preview serves the built site (default [http://localhost:4173/tanaka-skills-catalog/](http://localhost:4173/tanaka-skills-catalog/)) after `npm run build`.

## Skills catalog

<!-- SKILLS_TABLE_START -->

| Skill | Category | Version | Safety | Platforms | Link |
| --- | --- | --- | --- | --- | --- |
| **Critical FII Analysis (Brazilian REITs)** | `finance` | 1.0.0 | read-only | cursor, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/finance/fii-critical-analysis/SKILL.md) |
| **Grok Bot + Meta Muse via Discord** | `integrations` | 1.0.0 | elevated care | cursor, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/integrations/grok-bot-meta-muse-discord/SKILL.md) |
| **Email Cleanup (Safe Junk Workflow)** | `productivity` | 1.0.0 | guided | cursor, gmail, outlook, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/productivity/email-cleanup/SKILL.md) |

<!-- SKILLS_TABLE_END -->

## Repository layout

```
skills/                 # Skill packages (SKILL.md + portal.json)
schemas/                # JSON Schema for validation
scripts/                # validate, sync-readme, generate-catalog
portal/                 # Vite static site (GitHub Pages artifact)
docs/i18n/              # Translated README mirrors
.github/workflows/      # CI and Pages deploy
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). New skills must pass `npm run validate` and include synchronized README table rows (`npm run sync-readme`).

## License

[MIT](LICENSE) — Copyright (c) 2026 SergioTanakAI