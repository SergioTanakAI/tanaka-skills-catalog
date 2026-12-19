import { useState, type MouseEvent } from "react";
import type { CatalogSkill, Locale } from "./types";
import { formatCategory, pickLocalized, t } from "./i18n";
import type { ViewMode } from "./urlState";
import { IconCopy, IconCheck } from "./icons";

export interface SkillDirectoryProps {
  locale: Locale;
  skills: CatalogSkill[];
  view: ViewMode;
  onOpenSkill: (slug: string) => void;
}

export function SkillDirectory({
  locale,
  skills,
  view,
  onOpenSkill,
}: SkillDirectoryProps) {
  if (view === "grid") {
    return (
      <ul className="skill-grid">
        {skills.map((skill) => (
          <li key={skill.slug}>
            <SkillGridItem
              locale={locale}
              skill={skill}
              onOpen={() => onOpenSkill(skill.slug)}
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="skill-table-wrap">
      <table className="skill-table">
        <thead>
          <tr>
            <th scope="col">{t(locale, "sortName").replace(" A–Z", "")}</th>
            <th scope="col">{t(locale, "tableSlug")}</th>
            <th scope="col" className="col-summary">
              {t(locale, "tableSummary")}
            </th>
            <th scope="col">{t(locale, "sortCategory")}</th>
            <th scope="col">{t(locale, "tags")}</th>
            <th scope="col" className="col-actions">
              <span className="sr-only">{t(locale, "tableActions")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <SkillTableRow
              key={skill.slug}
              locale={locale}
              skill={skill}
              onOpen={() => onOpenSkill(skill.slug)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkillGridItem({
  locale,
  skill,
  onOpen,
}: {
  locale: Locale;
  skill: CatalogSkill;
  onOpen: () => void;
}) {
  return (
    <article className="skill-grid__item">
      <header className="skill-grid__head">
        <button type="button" className="skill-grid__title" onClick={onOpen}>
          {skill.name}
        </button>
        <span className="mono skill-grid__slug">{skill.slug}</span>
      </header>
      <p className="skill-grid__summary">
        {pickLocalized(locale, skill.portal.summary)}
      </p>
      <footer className="skill-grid__meta">
        <span>{formatCategory(locale, skill.category)}</span>
        <span className="skill-grid__tags mono">
          {skill.tags.slice(0, 5).join(" · ")}
          {skill.tags.length > 5 ? " …" : ""}
        </span>
      </footer>
    </article>
  );
}

function SkillTableRow({
  locale,
  skill,
  onOpen,
}: {
  locale: Locale;
  skill: CatalogSkill;
  onOpen: () => void;
}) {
  const [slugCopy, setSlugCopy] = useState<"idle" | "ok" | "fail">("idle");

  const copySlug = async (e: MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(skill.slug);
      setSlugCopy("ok");
      setTimeout(() => setSlugCopy("idle"), 1500);
    } catch {
      setSlugCopy("fail");
    }
  };

  return (
    <tr className="skill-row" onClick={onOpen} tabIndex={0} role="link" onKeyDown={(e) => {
      if (e.key === "Enter") onOpen();
    }}>
      <td>
        <button type="button" className="skill-row__name" onClick={onOpen}>
          {skill.name}
        </button>
      </td>
      <td className="mono">
        <span className="skill-row__slug">{skill.slug}</span>
      </td>
      <td className="col-summary skill-row__summary">
        {pickLocalized(locale, skill.portal.summary)}
      </td>
      <td>{formatCategory(locale, skill.category)}</td>
      <td className="mono skill-row__tags">
        {skill.tags.join(" · ")}
      </td>
      <td className="col-actions">
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          onClick={copySlug}
          title={t(locale, "copySlug")}
          aria-label={t(locale, "copySlug")}
        >
          {slugCopy === "ok" ? <IconCheck /> : <IconCopy />}
        </button>
      </td>
    </tr>
  );
}