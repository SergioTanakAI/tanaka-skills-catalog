import type { Locale } from "./types";
import { t } from "./i18n";

const CONTRIB_URL =
  "https://github.com/SergioTanakAI/tanaka-skills-catalog/blob/main/CONTRIBUTING.md";

export function ContributeStrip({ locale }: { locale: Locale }) {
  return (
    <aside className="contribute-strip">
      <div className="contribute-strip__inner">
        <div>
          <h2 className="contribute-strip__title">{t(locale, "contributeTitle")}</h2>
          <p className="contribute-strip__body">{t(locale, "contributeBody")}</p>
        </div>
        <a className="btn btn--primary" href={CONTRIB_URL} target="_blank" rel="noreferrer">
          {t(locale, "contributeCta")}
        </a>
      </div>
    </aside>
  );
}