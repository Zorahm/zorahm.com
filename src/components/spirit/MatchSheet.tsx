import {
  SPIRIT_TEAM,
  formatDay,
  formatDaysAfter,
  type Lang,
  type SpiritMatch,
  type SpiritStrings,
} from "@/content";
import { ArrowUpRightIcon } from "../eco/icons";
import eco from "../eco/eco.module.css";
import styles from "./SpiritPage.module.css";

export function MatchSheet({
  match,
  previous,
  lang,
  note,
}: {
  match: SpiritMatch;
  previous?: SpiritMatch;
  lang: Lang;
  note: SpiritStrings;
}) {
  // A title from a later day says how much later it came
  const later = previous !== undefined && previous.date !== match.date;

  return (
    <li className={styles.sheet}>
      <p className={styles.stamp}>
        <time dateTime={match.date}>{formatDay(match.date, lang)}</time>
        {later && (
          <span className={styles.gap}>
            {formatDaysAfter(previous.date, match.date, lang)}
          </span>
        )}
      </p>

      <h3 className={styles.prize}>{match.prize}</h3>
      <p className={styles.event}>
        {match.discipline}
        <span aria-hidden="true"> · </span>
        {match.event}
        <span aria-hidden="true"> · </span>
        {match.venue}
      </p>

      <p className={styles.score}>
        <span className={styles.side}>{SPIRIT_TEAM}</span>
        <b className={styles.digits}>
          <span>{match.score[0]}</span>
          <span className={styles.colon} aria-hidden="true">
            :
          </span>
          <span className={styles.lost}>{match.score[1]}</span>
        </b>
        <span className={`${styles.side} ${styles.away}`}>
          {match.opponent}
        </span>
      </p>

      <p className={styles.text}>{match.line}</p>

      <dl className={styles.roster}>
        <div>
          <dt>{note.scoreWord}</dt>
          <dd>{match.format}</dd>
        </div>
        <div>
          <dt>{note.rosterWord}</dt>
          <dd>{match.roster.join(" · ")}</dd>
        </div>
        <div>
          <dt>{note.coachWord}</dt>
          <dd>{match.coach}</dd>
        </div>
      </dl>

      <a
        className={`${eco.inkLink} ${styles.source}`}
        href={match.source}
        target="_blank"
        rel="noreferrer"
      >
        {note.sourceWord}
        <ArrowUpRightIcon />
      </a>
    </li>
  );
}
