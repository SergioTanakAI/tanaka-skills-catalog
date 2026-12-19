import { useRef, useEffect } from "react";
import type { Locale } from "./types";
import { t } from "./i18n";
import { IconGithub, IconSearch } from "./icons";

const REPO_URL = "https://github.com/SergioTanakAI/tanaka-skills-catalog";
const CONTRIB_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;

export interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  query: string;
  onQueryChange: (q: string) => void;
  onOpenFilters?: () => void;
  showFilterButton?: boolean;
}

function shortcutLabel(): string {
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform);
  return isMac ? "⌘K" : "Ctrl+K";
}

export function Header({
  locale,
  onLocaleChange,
  query,
  onQueryChange,
  onOpenFilters,
  showFilterButton,
}: HeaderProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="site-header__brand">
        <a href={import.meta.env.BASE_URL} className="wordmark">
          <span className="wordmark__title">{t(locale, "brand")}</span>
          <span className="wordmark__slug mono">{t(locale, "repoSlug")}</span>
        </a>
      </div>

      <div className="site-header__search">
        <IconSearch className="search__icon" />
        <input
          ref={searchRef}
          type="search"
          className="search__input"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t(locale, "searchPlaceholder")}
          aria-label={t(locale, "searchAria")}
          autoComplete="off"
          spellCheck={false}
        />
        <kbd className="search__kbd mono" aria-hidden>
          {shortcutLabel()}
        </kbd>
      </div>

      <nav className="site-header__nav" aria-label="Site">
        {showFilterButton ? (
          <button
            type="button"
            className="btn btn--ghost header-filters"
            onClick={onOpenFilters}
          >
            <IconFilterBtn />
            {t(locale, "categories")}
          </button>
        ) : null}
        <div
          className="lang-switch"
          role="group"
          aria-label={t(locale, "language")}
        >
          <button
            type="button"
            className={locale === "en" ? "is-active" : ""}
            onClick={() => onLocaleChange("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={locale === "pt-BR" ? "is-active" : ""}
            onClick={() => onLocaleChange("pt-BR")}
          >
            PT-BR
          </button>
        </div>
        <a
          className="btn btn--ghost"
          href={CONTRIB_URL}
          target="_blank"
          rel="noreferrer"
        >
          {t(locale, "contributing")}
        </a>
        <a
          className="btn btn--ghost"
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
        >
          <IconGithub />
          {t(locale, "github")}
        </a>
      </nav>
    </header>
  );
}

function IconFilterBtn() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
    </svg>
  );
}