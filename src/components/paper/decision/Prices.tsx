import type { Lang } from "@/content";
import {
  PAPER_DECISION_PRICE_CALLS,
  PAPER_DECISION_PRICE_KEYS,
  PAPER_DECISION_PRICE_MAX,
  PAPER_DECISION_PRICES,
  formatPaperNumber,
  formatPaperRatio,
  formatPaperUsd,
  priceOfMillionCalls,
  type PaperDecisionStrings,
} from "@/content/paperDecision";
import { PaperTabs } from "./PaperDecisionControls";
import styles from "./PaperDecisionPage.module.css";
import { DataTable } from "./Primitives";

export function Prices({ paper, lang }: { paper: PaperDecisionStrings; lang: Lang }) {
  const { price } = paper;

  return (
    <figure className={styles.panel}>
      <figcaption>
        <div className={styles.panelTitle}>{price.caption}</div>
        <p className={styles.smallNote}>{price.barScale} {formatPaperUsd(PAPER_DECISION_PRICE_MAX, lang)}.</p>
      </figcaption>
      <PaperTabs
        id="price"
        label={price.caption}
        tabs={PAPER_DECISION_PRICE_CALLS.map((call, index) => {
          const copy = price.calls[index];
          const cost = priceOfMillionCalls(call);

          return {
            name: copy.label,
            panel: (
              <>
                <p className={styles.tokenCounts}>
                  <span>{formatPaperNumber(call.inputTokens, lang)} {price.tokens.input}</span>
                  <span>{formatPaperNumber(call.answerTokens, lang)} {price.tokens.output}</span>
                </p>
                <p className={styles.smallNote}>{copy.basis}</p>
                <DataTable
                  columns={[paper.index.model, price.amount, price.ratio]}
                  rows={PAPER_DECISION_PRICE_KEYS.map((key) => [
                    <>
                      {price.names[key]}
                      {key === "haikuLow" && (
                        <small>{PAPER_DECISION_PRICES.thinkingTokens} {price.thinkingAssumption}</small>
                      )}
                      <span className={styles.priceTrack} aria-hidden="true">
                        <span
                          data-baseline={key === "decision"}
                          style={{ width: (cost[key] / PAPER_DECISION_PRICE_MAX) * 100 + "%" }}
                        />
                      </span>
                    </>,
                    formatPaperUsd(cost[key], lang),
                    formatPaperRatio(cost[key] / cost.decision, lang),
                  ])}
                />
              </>
            ),
          };
        })}
      />
    </figure>
  );
}
