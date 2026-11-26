import Link from "next/link";
import type { ReactNode } from "react";
import { otherLang, paperDecisionLlmsPath, paperDecisionPath, paperPath, type Lang } from "@/content";
import {
  PAPER_DECISION_DATE,
  PAPER_DECISION_EXPERIMENTS,
  PAPER_DECISION_SECTIONS,
  PAPER_DECISION_SOURCES,
  PAPER_DECISION_TIMELINE,
  PAPER_DECISION_TIMING,
  PAPER_DECISION_USES,
  formatPaperDate,
  formatPaperDuration,
  getPaperDecision,
  getPaperDecisionExample,
  getPaperDecisionExperiment,
  getPaperDecisionPractice,
  paperArchivedTiming,
  paperPriceRanges,
  paperPriceTariffs,
  type PaperDecisionSection,
} from "@/content/paperDecision";
import { EcoShell } from "../../eco/EcoShell";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../../eco/icons";
import { ExampleCalls } from "./ExampleCalls";
import { ExperimentResult } from "./ExperimentResult";
import { IndexResults } from "./IndexResults";
import { PaperDecisionBackground } from "./PaperDecisionBackground";
import { PaperTabs } from "./PaperDecisionControls";
import styles from "./PaperDecisionPage.module.css";
import { PaperDecisionPractice } from "./PaperDecisionPractice";
import { PaperHalftone } from "./PaperHalftone";
import { Prices } from "./Prices";
import { DataTable, NumberTiles, SourceLinks } from "./Primitives";

type ReadingSection = Exclude<PaperDecisionSection, "practice" | "sources">;

export function PaperDecisionPage({ lang }: { lang: Lang }) {
  const paper = getPaperDecision(lang);
  const ticket = getPaperDecisionExample(lang, "ticket");
  const sections = PAPER_DECISION_SECTIONS.filter((id) => id !== "practice" && id !== "sources");
  const blocks: Record<ReadingSection, ReactNode> = {
    what: (
      <>
        <p>{paper.intro.scenario}</p>
        <ExampleCalls example={ticket} labels={paper.exampleLabels} inputLabel={paper.intro.message} levelLabel={paper.intro.urgencyLevel} />
        <p>{paper.intro.explanation}</p>
        <details className={styles.disclosure}>
          <summary>{paper.detailLabels.types}</summary>
          <p className={styles.smallNote}>{paper.intro.model}</p>
          <dl className={styles.types}>
            {paper.intro.types.map(({ name, text }) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          {ticket.explanation.map((text) => <p key={text} className={styles.smallNote}>{text}</p>)}
          <p>{paper.intro.extensions}</p>
          <p>{paper.intro.calibration}</p>
          <SourceLinks ids={["jevUpdate", "liquidTypes", "gemini", "openrouter", "aaMethod"]} />
        </details>
      </>
    ),
    use: (
      <>
        <PaperTabs
          id="use"
          label={paper.sections.use}
          tabs={PAPER_DECISION_USES.map((id) => {
            const example = getPaperDecisionExample(lang, id);
            return {
              name: example.label,
              panel: (
                <>
                  {example.explanation.map((text) => <p key={text} className={styles.tabIntro}>{text}</p>)}
                  {example.sources.length > 0 && <SourceLinks ids={example.sources} />}
                  <ExampleCalls example={example} labels={paper.exampleLabels} commandInput={id === "commands"} />
                </>
              ),
            };
          })}
        />
        <p className={styles.warning}>{paper.useWarning}</p>
      </>
    ),
    models: (
      <>
        <ol className={styles.timeline}>
          {PAPER_DECISION_TIMELINE.map(({ date, source }, index) => (
            <li key={date}>
              <details className={styles.disclosure} name="decision-timeline">
                <summary>
                  <span className={styles.milestone}>
                    <time dateTime={date}>{formatPaperDate(date, lang)}</time>
                    <span>{paper.timeline[index].title}</span>
                  </span>
                </summary>
                <p>{paper.timeline[index].text}</p>
                <SourceLinks ids={[source]} />
              </details>
            </li>
          ))}
        </ol>
        <details className={styles.disclosure}>
          <summary>{paper.modelNotes.title}</summary>
          <dl className={styles.limitList}>
            {paper.modelNotes.entries.map(({ name, text, sources }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}<SourceLinks ids={sources} /></dd>
              </div>
            ))}
          </dl>
        </details>
      </>
    ),
    index: <IndexResults paper={paper} lang={lang} />,
    why: (
      <>
        <p>{paperPriceRanges(lang)}</p>
        <Prices paper={paper} lang={lang} />
        <details className={styles.disclosure}>
          <summary>{paper.detailLabels.pricing}</summary>
          <p>{paper.price.intro}</p>
          <NumberTiles figures={paperPriceTariffs(lang)} />
          <p className={styles.smallNote}>{paper.price.billingNote}</p>
          <p className={styles.smallNote}>{paper.price.geminiComparison}</p>
          <SourceLinks ids={["openrouter", "haiku", "liquid", "gemini"]} />
        </details>
        <div className={styles.panel}>
          <DataTable
            caption={paper.timing.caption}
            columns={[paper.index.model, paper.index.score, paper.timing.duration]}
            rows={PAPER_DECISION_TIMING.map(({ model, score, durationMs }) => [
              model, score, formatPaperDuration(durationMs, lang),
            ])}
          />
          <p className={styles.smallNote}>{paper.timing.note}</p>
          <SourceLinks ids={["aaV2"]} />
        </div>
        <p>{paper.timing.extra}</p>
        <SourceLinks ids={["aaV2", "nace", "gemini"]} />
        <details className={styles.disclosure}>
          <summary>{paper.timing.archive.title}</summary>
          <NumberTiles figures={paperArchivedTiming(lang).map(([label, value]) => ({ value, label }))} />
          <p className={styles.smallNote}>{paper.timing.archive.note}</p>
          <SourceLinks ids={["jev", "haikuPerformance"]} />
        </details>
      </>
    ),
    scale: (
      <>
        <p>{paper.scale.intro}</p>
        <PaperTabs
          id="experiment"
          label={paper.sections.scale}
          tabs={PAPER_DECISION_EXPERIMENTS.map((id) => {
            const experiment = getPaperDecisionExperiment(lang, id);
            return {
              name: experiment.label,
              panel: <ExperimentResult experiment={experiment} labels={paper.exampleLabels} lang={lang} />,
            };
          })}
        />
        <details className={styles.disclosure}>
          <summary>{paper.detailLabels.measurement}</summary>
          <p className={styles.smallNote}>{paper.scale.setup}</p>
          <p className={styles.smallNote}>{paper.scale.note}</p>
        </details>
        <details className={styles.disclosure}>
          <summary>{paper.scale.footprint.title}</summary>
          <NumberTiles figures={paper.scale.footprint.cards.map(({ model, amount, text }) => ({
            value: amount,
            label: <><b>{model}</b><p>{text}</p></>,
          }))} />
          <p className={styles.smallNote}>{paper.scale.footprint.note}</p>
        </details>
      </>
    ),
    limits: (
      <div className={styles.limitAccordion}>
        {paper.limits.map(({ title, text }) => (
          <details key={title} name="decision-limits" className={styles.disclosure}>
            <summary>{title}</summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    ),
  };

  return (
    <EcoShell lang={lang} otherHref={paperDecisionPath(otherLang(lang))} current="paper">
      <article className={styles.article}>
        <PaperDecisionBackground />
        <header className={styles.hero}>
          <PaperHalftone />
          <Link href={paperPath(lang)} className={styles.back}><ArrowLeftIcon />{paper.back}</Link>
          <div className={styles.opening}>
            <p className={styles.format}>{paper.opening.format}</p>
            <h1>{paper.title}</h1>
            <p className={styles.lead}>{paper.lead}</p>
          </div>
          <div className={styles.startLinks}>
            <a href="#what" className={styles.begin}>{paper.opening.example} <ArrowRightIcon /></a>
            <a href="#scale" className={styles.begin}>{paper.opening.research} <ArrowRightIcon /></a>
          </div>
        </header>
        <div className={styles.main}>
          {sections.map((id) => (
            <section
              key={id}
              id={id}
              aria-labelledby={id + "-heading"}
              className={styles.part}
              tabIndex={-1}
            >
              <h2 id={id + "-heading"} className={styles.chapterTitle}>{paper.sections[id]}</h2>
              {blocks[id]}
            </section>
          ))}
          <section id="sources" aria-label={paper.sections.sources} className={styles.endnotes} tabIndex={-1}>
            <details className={styles.disclosure}>
              <summary>{paper.sections.sources}</summary>
              <ul className={styles.sources}>
                {Object.values(PAPER_DECISION_SOURCES).map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noreferrer">{source.label} <ArrowUpRightIcon /></a>
                  </li>
                ))}
              </ul>
            </details>
            <p className={styles.edition}>
              <a href={paperDecisionLlmsPath(lang)}>{paper.textVersion}</a>
              <span>{paper.dates.updated} <time dateTime={PAPER_DECISION_DATE}>{formatPaperDate(PAPER_DECISION_DATE, lang, true)}</time></span>
            </p>
          </section>
        </div>
        <PaperDecisionPractice title={paper.sections.practice} practice={getPaperDecisionPractice(lang)} />
      </article>
    </EcoShell>
  );
}
