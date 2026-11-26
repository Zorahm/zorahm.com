import type { Space3DStrings } from "@/content";
import styles from "./Space3DPage.module.css";

export function LoadingOverlay({
  fading,
  slow,
  loading,
}: {
  fading: boolean;
  slow: boolean;
  loading: Space3DStrings["loading"];
}) {
  return (
    <div
      className={`${styles.loading} ${fading ? styles.loadingGone : ""}`}
      role="status"
      aria-live="polite"
    >
      <p className={styles.loadingTitle}>{loading.title}</p>
      <div className={styles.loadingBar} aria-hidden="true" />
      <p
        className={`${styles.loadingNote} ${slow ? styles.shown : ""}`}
        aria-hidden={!slow}
      >
        {loading.note}
      </p>
    </div>
  );
}
