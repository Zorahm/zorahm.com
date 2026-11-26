import Image from "next/image";
import type { Lang } from "@/content";
import {
  PAPER_DECISION_IMAGES,
  PAPER_DECISION_INDEX_DETAIL_SOURCES,
  PAPER_DECISION_INDEX_WEIGHTS,
  PAPER_DECISION_RANKING,
  formatPaperNumber,
  type PaperDecisionStrings,
} from "@/content/paperDecision";
import { ArrowUpRightIcon } from "../../eco/icons";
import styles from "./PaperDecisionPage.module.css";
import { DataTable, SourceLinks } from "./Primitives";

export function IndexResults({ paper, lang }: { paper: PaperDecisionStrings; lang: Lang }) {
  const { index } = paper;
  const columns = [index.model, index.rank, index.score];
  const rankings = PAPER_DECISION_RANKING.map(({ model, score }, position) => [
    model,
    position + 1,
    formatPaperNumber(score, lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  ]);

  return (
    <>
      <p>{index.lead}</p>
      <p>{index.v21Note}</p>
      <div className={styles.panel}>
        <DataTable caption={index.rankCaption} columns={columns} rows={rankings.slice(0, 5)} />
        <details className={styles.disclosure}>
          <summary>{paper.detailLabels.rankings}</summary>
          <DataTable columns={columns} rows={rankings.slice(5)} />
        </details>
      </div>
      <SourceLinks ids={["aaIndex", "nace"]} />
      <details className={styles.disclosure}>
        <summary>{index.methodology}</summary>
        <p>{index.metricNote}</p>
        <DataTable
          columns={[index.metric, index.weight]}
          rows={PAPER_DECISION_INDEX_WEIGHTS.map(({ evaluation, weight }, position) => [
            <>{evaluation}<small>{index.metricDescriptions[position]}</small></>,
            formatPaperNumber(weight / 100, lang, { style: "percent" }),
          ])}
        />
        <SourceLinks ids={["aaMethod"]} />
      </details>
      <details className={styles.disclosure}>
        <summary>{index.details.title}</summary>
        {index.details.notes.map((note) => <p key={note}>{note}</p>)}
        <SourceLinks ids={PAPER_DECISION_INDEX_DETAIL_SOURCES} />
      </details>
      <details className={styles.disclosure}>
        <summary>{index.archiveTitle}</summary>
        <p>{index.v1Note}</p>
        <div className={styles.archives}>
          {(["before", "after", "v2"] as const).map((id) => {
            const image = PAPER_DECISION_IMAGES[id];
            const copy = index.archives[id];

            return (
              <figure key={id} className={styles.archive}>
                <figcaption>
                  <h3>{copy.title}</h3>
                  <p>{copy.caption}</p>
                </figcaption>
                <Image {...image} alt={copy.alt} />
                <a href={image.src} target="_blank" rel="noreferrer">{index.original} <ArrowUpRightIcon /></a>
              </figure>
            );
          })}
        </div>
      </details>
    </>
  );
}
