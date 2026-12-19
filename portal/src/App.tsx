import { useCallback, useEffect, useMemo, useState } from "react";
import type { Catalog, CatalogSkill, Locale } from "./types";
import { pickLocalized, safetyLabel, t } from "./i18n";

const REPO_URL = "https://github.com/SergioTanakAI/tanaka-skills-catalog";
const LOCALE_KEY = "tanaka-skills-catalog-locale";

function readLocale(): Locale {
  const saved = localStorage.getItem(LOCALE_KEY);
  if (saved === "pt-BR" || saved === "en") return saved;
  if (navigator.language.toLowerCase().startsWith("pt")) return "pt-BR";
  return "en";
}

function readSkillSlugFromHash(): string | null {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return null;
  if (hash.startsWith("skill/")) {
    return decodeURIComponent(hash.slice("skill/".length));
  }
  return null;
}

export function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [locale, setLocale] = useState<Locale>(() => readLocale());
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() =>
    readSkillSlugFromHash(),
  );
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    fetch(`${base}catalog.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<Catalog>;
      })
      .then(setCatalog)
      .catch(() => setError(t(locale, "loadError")));
  }, [locale]);

  useEffect(() => {
    localStorage.setItem(LOCALE_KEY, locale);
  }, [locale]);

  useEffect(() => {
    const onHash = () => setSelectedSlug(readSkillSlugFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const openSkill = useCallback((slug: string) => {
    window.location.hash = `skill/${encodeURIComponent(slug)}`;
    setSelectedSlug(slug);
    setCopyState("idle");
  }, []);

  const closeSkill = useCallback(() => {
    window.location.hash = "";
    setSelectedSlug(null);
    setCopyState("idle");
  }, []);

  const filtered = useMemo(() => {
    if (!catalog) return [];
    const q = query.trim().toLowerCase();
    return catalog.skills.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (!q) return true;
      const portal = s.portal;
      const hay = [
        s.name,
        s.description,
        s.category,
        s.slug,
        ...s.tags,
        pickLocalized(locale, portal.summary),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [catalog, query, category, locale]);

  const selected: CatalogSkill | undefined = catalog?.skills.find(
    (s) => s.slug === selectedSlug,
  );

  const copySkill = async (skill: CatalogSkill) => {
    try {
      await navigator.clipboard.writeText(skill.skillMdFull);
      setCopyState("ok");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("fail");
    }
  };

  if (error) {
    return (
      <div className="app">
        <p className="empty">{error}</p>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="app">
        <p className="empty">{t(locale, "loading")}</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <h1>{t(locale, "title")}</h1>
          <p>{t(locale, "subtitle")}</p>
        </div>
        <div className="lang-toggle" role="group" aria-label={t(locale, "language")}>
          <button
            type="button"
            className={locale === "en" ? "active" : ""}
            onClick={() => setLocale("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={locale === "pt-BR" ? "active" : ""}
            onClick={() => setLocale("pt-BR")}
          >
            PT-BR
          </button>
        </div>
      </header>

      {!selected ? (
        <>
          <div className="toolbar">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(locale, "searchPlaceholder")}
              aria-label={t(locale, "searchPlaceholder")}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={t(locale, "allCategories")}
            >
              <option value="all">{t(locale, "allCategories")}</option>
              {catalog.categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="empty">{t(locale, "noResults")}</p>
          ) : (
            <div className="grid">
              {filtered.map((skill) => (
                <article key={skill.slug} className="card">
                  <div className="meta">
                    <span className="chip">{skill.category}</span>
                    <span className="chip accent">
                      {safetyLabel(locale, skill.safety_level)}
                    </span>
                    <span className="chip">v{skill.version}</span>
                  </div>
                  <h2>{skill.name}</h2>
                  <p className="desc">
                    {pickLocalized(locale, skill.portal.summary)}
                  </p>
                  <div className="meta">
                    {skill.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => openSkill(skill.slug)}
                  >
                    {t(locale, "viewDetails")}
                  </button>
                </article>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="detail">
          <button type="button" className="btn" onClick={closeSkill}>
            ← {t(locale, "back")}
          </button>
          <section>
            <div className="meta" style={{ marginTop: "0.75rem" }}>
              <span className="chip">{selected.category}</span>
              <span className="chip accent">
                {safetyLabel(locale, selected.safety_level)}
              </span>
              <span className="chip">
                {t(locale, "version")} {selected.version}
              </span>
              {selected.requires_approval ? (
                <span className="chip">{t(locale, "requiresApproval")}</span>
              ) : null}
            </div>
            <h2>{selected.name}</h2>
            <p className="desc">
              {pickLocalized(locale, selected.portal.summary)}
            </p>
          </section>

          <section>
            <h3>{t(locale, "workflow")}</h3>
            <ol>
              {selected.portal.workflow_stages.map((stage) => (
                <li key={stage.id}>
                  <div className="stage-title">
                    {pickLocalized(locale, stage.title)}
                  </div>
                  <MutedBlock>
                    {pickLocalized(locale, stage.description)}
                  </MutedBlock>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3>{t(locale, "guardrails")}</h3>
            <ul>
              {selected.portal.guardrails.map((g, i) => (
                <li key={i}>{pickLocalized(locale, g.text)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>{t(locale, "examples")}</h3>
            <ul>
              {selected.portal.examples.map((ex, i) => (
                <li key={i}>
                  <code>{pickLocalized(locale, ex.prompt)}</code>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>{t(locale, "platforms")}</h3>
            <div className="meta">
              {selected.platforms.map((p) => (
                <span key={p} className="chip">
                  {p}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3>{t(locale, "tags")}</h3>
            <div className="meta">
              {selected.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <div className="btn-row">
            <a
              className="btn primary"
              href={selected.githubViewUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t(locale, "viewOnGithub")}
            </a>
            <a
              className="btn"
              href={selected.githubRawUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t(locale, "viewRaw")}
            </a>
            <button
              type="button"
              className="btn"
              onClick={() => copySkill(selected)}
            >
              {copyState === "ok"
                ? t(locale, "copied")
                : copyState === "fail"
                  ? t(locale, "copyFailed")
                  : t(locale, "copySkill")}
            </button>
          </div>
        </div>
      )}

      <p className="footer-links">
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          {t(locale, "repoLink")}
        </a>
      </p>
    </div>
  );
}

function MutedBlock({ children }: { children: string }) {
  return <span style={{ color: "var(--muted)", display: "block" }}>{children}</span>;
}