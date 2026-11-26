import type { Body } from "@/content";
import styles from "./Space3DPage.module.css";

export function BodyCard({
  body,
  backLabel,
  onClose,
}: {
  body: Body;
  backLabel: string;
  onClose: () => void;
}) {
  return (
    // Ключ по телу: смена выбора перезапускает проявление карточки
    <article key={body.id} className={styles.card}>
      <p className={styles.eyebrow}>{body.eyebrow}</p>
      <h2 className={styles.title}>{body.name}</h2>
      <p className={styles.tagline}>{body.tagline}</p>

      <dl className={styles.values}>
        {body.stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <p className={styles.text}>{body.body}</p>

      <button type="button" className={styles.back} onClick={onClose}>
        <i aria-hidden="true">←</i>
        {backLabel}
      </button>
    </article>
  );
}
