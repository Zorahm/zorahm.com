import type { GargantuaStrings } from "@/content";
import { CloseIcon } from "../eco/icons";
import styles from "./GargantuaPage.module.css";

export function AboutCard({
  t,
  layerClassName,
  onClose,
}: {
  t: GargantuaStrings;
  layerClassName: string;
  onClose: () => void;
}) {
  return (
    <aside className={`${layerClassName} ${styles.about}`}>
      <p className={styles.label}>{t.actions.about}</p>
      <p className={styles.aboutText}>{t.note}</p>
      <button
        type="button"
        className={`${styles.iconButton} ${styles.aboutClose}`}
        aria-label={t.actions.close}
        onClick={onClose}
      >
        <CloseIcon />
      </button>
    </aside>
  );
}
