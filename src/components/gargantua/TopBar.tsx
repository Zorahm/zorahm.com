import Link from "next/link";
import { gargantuaPath, getUi, langPath, otherLang, type Lang } from "@/content";
import { Mark } from "../eco/EcoShell";
import { InfoIcon, MaximizeIcon } from "../eco/icons";
import styles from "./GargantuaPage.module.css";

export function TopBar({
  lang,
  layerClassName,
  aboutOpen,
  canFullscreen,
  onToggleAbout,
  onToggleFullscreen,
}: {
  lang: Lang;
  layerClassName: string;
  aboutOpen: boolean;
  canFullscreen: boolean;
  onToggleAbout: () => void;
  onToggleFullscreen: () => void;
}) {
  const ui = getUi(lang);
  const t = ui.gargantua;
  const other = otherLang(lang);
  const tag = ui.home.sections.gargantua.tag;

  return (
    <header className={`${layerClassName} ${styles.top}`}>
      <div className={styles.titleBlock}>
        <Link href={langPath(lang)} className={styles.home} aria-label="ZorahM">
          <Mark />
        </Link>
        <span className={styles.divider} aria-hidden="true" />
        <h1 className={styles.title}>{t.title}</h1>
        <span className={styles.tag}>{tag}</span>
      </div>

      <div className={styles.tools}>
        <nav className={styles.langs} aria-label={ui.switchLanguage}>
          <span className={styles.langActive} aria-current="page">
            {ui.langName}
          </span>
          <Link
            href={gargantuaPath(other)}
            hrefLang={other}
            lang={other}
            className={styles.langLink}
          >
            {getUi(other).langName}
          </Link>
        </nav>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={t.actions.about}
          aria-expanded={aboutOpen}
          onClick={onToggleAbout}
        >
          <InfoIcon />
        </button>
        {canFullscreen && (
          <button
            type="button"
            className={`${styles.iconButton} ${styles.fullscreen}`}
            aria-label={t.actions.fullscreen}
            onClick={onToggleFullscreen}
          >
            <MaximizeIcon />
          </button>
        )}
      </div>
    </header>
  );
}
