import type { ReactNode } from "react";
import {
  PAPER_DECISION_SOURCES,
  type PaperDecisionAnswer,
  type PaperDecisionStrings,
} from "@/content/paperDecision";
import { PaperJson } from "./PaperDecisionControls";
import styles from "./PaperDecisionPage.module.css";

export type DecisionLabels = PaperDecisionStrings["exampleLabels"];
export type DecisionSourceId = keyof typeof PAPER_DECISION_SOURCES;
type Rubric = NonNullable<PaperDecisionAnswer["rubric"]>;

export function SourceLinks({ ids }: { ids: readonly DecisionSourceId[] }) {
  return (
    <ul className={styles.citations}>
      {ids.map((id) => {
        const source = PAPER_DECISION_SOURCES[id];
        return <li key={id}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>;
      })}
    </ul>
  );
}

export function NumberTiles({ figures }: { figures: readonly { value: string; label: ReactNode }[] }) {
  return (
    <ul className={styles.numberTiles}>
      {figures.map(({ value, label }) => (
        <li key={value}>
          <strong>{value}</strong>
          <div>{label}</div>
        </li>
      ))}
    </ul>
  );
}

export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption?: string;
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <table className={styles.table}>
      {caption && <caption>{caption}</caption>}
      <thead>
        <tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([name, ...values], row) => (
          <tr key={row}>
            <th scope="row">{name}</th>
            {values.map((value, column) => <td key={column}>{value}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RubricDistribution({ levels, labels }: { levels: Rubric["levels"]; labels: DecisionLabels["rubric"] }) {
  const highestProbability = Math.max(...levels.map(({ probability }) => probability));

  return (
    <table className={styles.rubricTable}>
      <thead>
        <tr>
          <th scope="col">{labels.level}</th>
          <th scope="col">{labels.probability}</th>
        </tr>
      </thead>
      <tbody>
        {levels.map(({ label, probability, percent }) => (
          <tr key={label} data-highest={probability === highestProbability}>
            <th scope="row">{label}</th>
            <td>
              <span className={styles.rubricProbability}>
                <span className={styles.rubricTrack} aria-hidden="true">
                  <span style={{ width: probability * 100 + "%" }} />
                </span>
                <span>{percent}</span>
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Answer({ answer, labels }: { answer: PaperDecisionAnswer; labels: DecisionLabels }) {
  if (answer.rubric) {
    const { maximum, levels } = answer.rubric;
    return (
      <div className={styles.rubric}>
        <div className={styles.rubricSummary}>
          <strong className={styles.answerValue}>
            {answer.value}{maximum && " " + labels.rubric.outOf + " " + maximum}
          </strong>
          <span>{labels.rubric.mean}</span>
        </div>
        {answer.detail && <span className={styles.answerDetail}>{answer.detail}</span>}
        <details className={styles.disclosure}>
          <summary>{labels.rubric.distribution}</summary>
          <RubricDistribution levels={levels} labels={labels.rubric} />
        </details>
      </div>
    );
  }

  return (
    <>
      <strong className={styles.answerValue}>{answer.selectedLevel ?? answer.value}</strong>
      {answer.detail && <span className={styles.answerDetail}>{answer.detail}</span>}
    </>
  );
}

export function JsonDisclosure({ value, labels, name }: { value: string; labels: DecisionLabels; name: string }) {
  return (
    <PaperJson
      json={value}
      label={name}
      copy={labels.copy}
      copied={labels.copied}
      copyFailed={labels.copyFailed}
    />
  );
}
