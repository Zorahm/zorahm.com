import type { getPaperDecisionExample } from "@/content/paperDecision";
import styles from "./PaperDecisionPage.module.css";
import { JsonDisclosure, RubricDistribution, type DecisionLabels } from "./Primitives";

type Example = ReturnType<typeof getPaperDecisionExample>;

function ExampleResult({ row, labels, levelLabel }: {
  row: Example["calls"][number]["rows"][number];
  labels: DecisionLabels;
  levelLabel: string;
}) {
  const question = (
    <span className={styles.exampleQuestion}>
      <span>{labels.kinds[row.kind]}</span>
      <strong>{row.question}</strong>
    </span>
  );

  if (row.rubric) {
    const { mean, maximum, levels } = row.rubric;
    return (
      <li className={styles.exampleResult}>
        <details open>
          <summary className={styles.exampleRow}>
            {question}
            <span className={styles.exampleRating}>
              <span className={styles.exampleMetric}>
                <strong>{row.value}</strong>
                <span>{maximum && `${labels.rubric.outOf} ${maximum} · `}{labels.rubric.mean}</span>
              </span>
              {maximum && (
                <span className={styles.exampleMeter} aria-hidden="true">
                  <span style={{ width: (mean / Number(maximum)) * 100 + "%" }} />
                </span>
              )}
              <span className={styles.exampleToggle}>{labels.rubric.distribution}</span>
            </span>
          </summary>
          <div className={styles.exampleDistribution}>
            <RubricDistribution levels={levels} labels={{ ...labels.rubric, level: levelLabel }} />
          </div>
        </details>
      </li>
    );
  }

  return (
    <li className={styles.exampleResult}>
      <div className={styles.exampleRow}>
        {question}
        {row.choice ? (
          <div className={styles.exampleChoice}>
            <strong>{row.choice.label} <span>{row.choice.percent}</span></strong>
            {row.detail && <small>{row.detail}</small>}
          </div>
        ) : (
          <div className={styles.exampleMetric}>
            <strong>{row.selectedLevel ?? row.value}</strong>
            {row.detail && <span>{row.detail}</span>}
          </div>
        )}
      </div>
    </li>
  );
}

export function ExampleCalls({
  example,
  labels,
  inputLabel = labels.state,
  levelLabel = labels.rubric.level,
  commandInput = false,
}: {
  example: Example;
  labels: DecisionLabels;
  inputLabel?: string;
  levelLabel?: string;
  commandInput?: boolean;
}) {
  return (
    <>
      {example.calls.map((call) => (
        <figure key={call.state} className={styles.exampleCard} aria-label={example.label}>
          <div className={styles.exampleInput}>
            <span className={styles.exampleInputLabel}>{inputLabel}</span>
            {commandInput ? <pre><code>{call.state}</code></pre> : <blockquote><p>{call.state}</p></blockquote>}
          </div>
          <p className={styles.exampleOutputHeading}>{labels.output}</p>
          <ol className={styles.exampleResults}>
            {call.rows.map((row) => (
              <ExampleResult key={row.id} row={row} labels={labels} levelLabel={levelLabel} />
            ))}
          </ol>
          <details className={`${styles.disclosure} ${styles.exampleJson}`}>
            <summary>{labels.json}</summary>
            <JsonDisclosure value={call.rawJson} labels={labels} name={labels.json} />
          </details>
        </figure>
      ))}
    </>
  );
}
