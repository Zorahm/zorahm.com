import type { Lang } from "@/content";
import {
  formatPaperDuration,
  formatPaperNumber,
  type getPaperDecisionExperiment,
} from "@/content/paperDecision";
import styles from "./PaperDecisionPage.module.css";
import { Answer, JsonDisclosure, type DecisionLabels } from "./Primitives";

type Experiment = ReturnType<typeof getPaperDecisionExperiment>;

export function ExperimentResult({
  experiment,
  labels,
  lang,
}: {
  experiment: Experiment;
  labels: DecisionLabels;
  lang: Lang;
}) {
  return (
    <>
      <p className={styles.comparisonSituation}>{experiment.situation}</p>
      <div className={styles.comparisonCards}>
        {experiment.models.map((model, index) => (
          <section key={model.name} className={styles.comparisonCard} data-local={index === 0}>
            <header className={styles.comparisonHeader}>
              <div>
                <p>{model.origin}</p>
                <h3>{model.name}</h3>
              </div>
              <dl className={styles.comparisonLatency}>
                <dt>{index === 0 ? labels.localInference : labels.apiTime}</dt>
                <dd>{formatPaperDuration(model.latencyMs, lang)}</dd>
              </dl>
            </header>
            <dl className={styles.comparisonAnswers}>
              {experiment.rows.map((row) => {
                const answer = row.answers[index];
                return (
                  <div key={row.id} data-kind={answer.kind}>
                    <dt>{row.question}</dt>
                    <dd>
                      {answer.choice ? (
                        <div className={styles.comparisonChoice}>
                          <strong>{answer.choice.label}</strong>
                          <span title={answer.detail}>{answer.choice.percent}</span>
                        </div>
                      ) : (
                        <Answer answer={answer} labels={labels} />
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <dl className={styles.comparisonMetrics}>
              <div>
                <dt>{labels.inputTokens}</dt>
                <dd>{formatPaperNumber(model.inputTokens, lang)}</dd>
              </div>
              {index === 0 && (
                <div>
                  <dt>{labels.localRoundTrip}</dt>
                  <dd>{formatPaperDuration(experiment.localRoundTripMs, lang)}</dd>
                </div>
              )}
            </dl>
          </section>
        ))}
      </div>
      <p className={styles.resultNote}>{experiment.takeaway}</p>
      <details className={styles.disclosure}>
        <summary>{labels.excerpt}</summary>
        <div className={styles.input}>
          <span>{labels.state}</span>
          <p lang="en">{experiment.state}</p>
        </div>
        {experiment.evidenceNote && <p className={styles.smallNote}>{experiment.evidenceNote}</p>}
        {experiment.models.map((model) => (
          <div key={model.name}>
            <p className={styles.jsonModel}>{model.name}</p>
            <JsonDisclosure value={model.rawJson} labels={labels} name={model.name + " · JSON"} />
          </div>
        ))}
      </details>
    </>
  );
}
