import { useState, type ReactNode } from "react";
import type { CatalogSkill, Locale } from "./types";
import {
  formatCategory,
  pickLocalized,
  safetyLabel,
  t,
} from "./i18n";
import {
  IconCheck,
  IconCopy,
  IconExternal,
  IconGithub,
} from "./icons";

export interface SkillDetailViewProps {
  locale: Locale;
  skill: CatalogSkill;
  onNavigateCatalog: () => void;
  onNavigateCategory: (category: string) => void;
}

export function SkillDetailView({
  locale,
  skill,
  onNavigateCatalog,
  onNavigateCategory,
}: SkillDetailViewProps) {
  const [tab, setTab] = useState<"guide" | "raw">("guide");
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");

  const copySkill = async () => {
    try {
      await navigator.clipboard.writeText(skill.skillMdFull);
      setCopyState("ok");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("fail");
    }
  };

  const copyLabel =
    copyState === "ok"
      ? t(locale, "copied")
      : copyState === "fail"
        ? t(locale, "copySkillFailed")
        : t(locale, "copySkill");

  return (
    <article className="skill-detail">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={onNavigateCatalog}>
          {t(locale, "catalog")}
        </button>
        <span aria-hidden>/</span>
        <button type="button" onClick={() => onNavigateCategory(skill.category)}>
          {formatCategory(locale, skill.category)}
        </button>
        <span aria-hidden>/</span>
        <span className="breadcrumb__current">{skill.name}</span>
      </nav>

      <header className="skill-detail__header">
        <div className="skill-detail__title-block">
          <h1>{skill.name}</h1>
          <p className="mono skill-detail__slug">{skill.slug}</p>
        </div>
        <div className="skill-detail__actions">
          <button type="button" className="btn btn--primary" onClick={copySkill}>
            {copyState === "ok" ? <IconCheck /> : <IconCopy />}
            {copyLabel}
          </button>
          <a
            className="btn"
            href={skill.githubViewUrl}
            target="_blank"
            rel="noreferrer"
          >
            <IconGithub />
            {t(locale, "viewOnGithub")}
            <IconExternal />
          </a>
          <a
            className="btn"
            href={skill.githubRawUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t(locale, "viewRaw")}
            <IconExternal />
          </a>
        </div>
      </header>

      <div className="skill-detail__layout">
        <div className="skill-detail__main">
          <div className="tab-bar" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "guide"}
              className={tab === "guide" ? "is-active" : ""}
              onClick={() => setTab("guide")}
            >
              {t(locale, "tabGuide")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "raw"}
              className={tab === "raw" ? "is-active" : ""}
              onClick={() => setTab("raw")}
            >
              {t(locale, "tabRaw")}
            </button>
          </div>

          {tab === "guide" ? (
            <div className="skill-detail__guide">
              <section id="overview">
                <h2>{t(locale, "overview")}</h2>
                <p className="prose">{pickLocalized(locale, skill.portal.summary)}</p>
                {skill.description ? (
                  <p className="prose muted">{skill.description}</p>
                ) : null}
              </section>

              <section id="workflow">
                <h2>{t(locale, "workflow")}</h2>
                <ol className="stage-list">
                  {skill.portal.workflow_stages.map((stage) => (
                    <li key={stage.id}>
                      <h3>{pickLocalized(locale, stage.title)}</h3>
                      <p>{pickLocalized(locale, stage.description)}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="guardrails">
                <h2>{t(locale, "guardrails")}</h2>
                <ul className="prose">
                  {skill.portal.guardrails.map((g, i) => (
                    <li key={i}>{pickLocalized(locale, g.text)}</li>
                  ))}
                </ul>
              </section>

              <section id="examples">
                <h2>{t(locale, "examples")}</h2>
                <ul className="example-list">
                  {skill.portal.examples.map((ex, i) => (
                    <li key={i}>
                      <pre className="mono">
                        <code>{pickLocalized(locale, ex.prompt)}</code>
                      </pre>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div className="skill-detail__raw">
              <pre className="raw-md mono">
                <code>{skill.skillMdFull}</code>
              </pre>
            </div>
          )}
        </div>

        <aside className="skill-detail__sidebar">
          <h2 className="sidebar__title">{t(locale, "metadata")}</h2>
          <dl className="meta-dl">
            <MetadataRow label={t(locale, "sortCategory")}>
              {formatCategory(locale, skill.category)}
            </MetadataRow>
            <MetadataRow label={t(locale, "version")}>
              <span className="mono">v{skill.version}</span>
            </MetadataRow>
            <MetadataRow label={t(locale, "safety")}>
              {safetyLabel(locale, skill.safety_level)}
            </MetadataRow>
            {skill.requires_approval ? (
              <MetadataRow label="Approval">
                {t(locale, "requiresApproval")}
              </MetadataRow>
            ) : null}
            <MetadataRow label={t(locale, "filePath")}>
              <span className="mono">{skill.relativeSkillMd}</span>
            </MetadataRow>
          </dl>

          <h3 className="sidebar__subtitle">{t(locale, "tags")}</h3>
          <ul className="tag-list mono">
            {skill.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <h3 className="sidebar__subtitle">{t(locale, "platforms")}</h3>
          <ul className="tag-list">
            {skill.platforms.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          {tab === "guide" ? (
            <nav className="toc" aria-label={t(locale, "onThisPage")}>
              <p className="toc__title">{t(locale, "onThisPage")}</p>
              <ul>
                <li>
                  <a href="#overview">{t(locale, "overview")}</a>
                </li>
                <li>
                  <a href="#workflow">{t(locale, "workflow")}</a>
                </li>
                <li>
                  <a href="#guardrails">{t(locale, "guardrails")}</a>
                </li>
                <li>
                  <a href="#examples">{t(locale, "examples")}</a>
                </li>
              </ul>
            </nav>
          ) : null}
        </aside>
      </div>
    </article>
  );
}

function MetadataRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </>
  );
}
