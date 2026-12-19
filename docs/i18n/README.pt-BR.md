# Tanaka Skills Catalog

**Idioma / Language:** [Português (Brasil)](README.pt-BR.md) · [English](../../README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../../LICENSE)
[![CI](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/ci.yml/badge.svg)](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/ci.yml)
[![GitHub Pages](https://img.shields.io/badge/catálogo-online-3d9cf5)](https://sergiotanakai.github.io/tanaka-skills-catalog/)

Catálogo **open source** de skills para agentes Cursor, com validação rigorosa, documentação bilíngue e portal estático.

**Catálogo ao vivo:** [https://sergiotanakai.github.io/tanaka-skills-catalog/](https://sergiotanakai.github.io/tanaka-skills-catalog/)

## Recursos

- Skills organizadas em `skills/<categoria>/<skill-slug>/`
- Frontmatter em `SKILL.md` e resumos amigáveis em `portal.json`
- `npm run validate` — validação JSON Schema
- `npm run sync-readme` — tabelas de skills nos READMEs
- CI no GitHub Actions em PRs e na branch `main`
- Deploy automático no GitHub Pages a cada push na `main`

### Publicar o catálogo (uma vez, admin do repositório)

Enquanto o GitHub Pages não estiver habilitado, o workflow de deploy falha com `Get Pages site failed`. Ative **Settings → Pages → Build and deployment → Source: GitHub Actions** e execute novamente o workflow [Deploy GitHub Pages](https://github.com/SergioTanakAI/tanaka-skills-catalog/actions/workflows/pages.yml). Detalhes: [docs/GITHUB_PAGES.md](../GITHUB_PAGES.md).

## Instalação e uso

### Usar uma skill no Cursor

1. Abra o [catálogo](https://sergiotanakai.github.io/tanaka-skills-catalog/) ou a tabela abaixo.
2. Copie o **SKILL.md** (botão no portal) ou abra o arquivo no GitHub.
3. No Cursor, adicione a skill ao projeto (por exemplo em `.cursor/skills/` ou no caminho usado pelo seu time), conforme a [documentação de skills do Cursor](https://docs.cursor.com/context/skills).
4. Invogue a skill no chat quando o cenário corresponder à seção **When to use**.

### Desenvolver localmente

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

O preview local usa o site gerado (por padrão [http://localhost:4173/tanaka-skills-catalog/](http://localhost:4173/tanaka-skills-catalog/)) após `npm run build`.

## Catálogo de skills

<!-- SKILLS_TABLE_START -->

| Skill | Category | Version | Safety | Platforms | Link |
| --- | --- | --- | --- | --- | --- |
| **Critical FII Analysis (Brazilian REITs)** | `finance` | 1.0.0 | read-only | cursor, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/finance/fii-critical-analysis/SKILL.md) |
| **Grok Bot + Meta Muse via Discord** | `integrations` | 1.0.0 | elevated care | cursor, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/integrations/grok-bot-meta-muse-discord/SKILL.md) |
| **Email Cleanup (Safe Junk Workflow)** | `productivity` | 1.0.0 | guided | cursor, gmail, outlook, generic | [SKILL.md](https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/skills/productivity/email-cleanup/SKILL.md) |

<!-- SKILLS_TABLE_END -->

## Estrutura do repositório

```
skills/                 # Pacotes de skill (SKILL.md + portal.json)
schemas/                # JSON Schema para validação
scripts/                # validate, sync-readme, generate-catalog
portal/                 # Site estático Vite (artefato do GitHub Pages)
docs/i18n/              # READMEs traduzidos
.github/workflows/      # CI e deploy Pages
```

## Como contribuir

Consulte [CONTRIBUTING.md](../../CONTRIBUTING.md). Novas skills devem passar em `npm run validate` e atualizar as tabelas com `npm run sync-readme`.

## Licença

[MIT](../../LICENSE) — Copyright (c) 2026 SergioTanakAI