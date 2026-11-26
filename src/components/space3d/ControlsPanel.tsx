"use client";

import type { Lang, Space3DStrings } from "@/content";
import {
  DEFAULT_PARAMS,
  resetView,
  setParam,
  toggleAuto,
  toggleBorders,
  type Params,
} from "./state";
import styles from "./Space3DPage.module.css";

/** Ползунки панели: ключ параметра и пределы в процентах */
const SLIDERS: { key: keyof Params; max: number }[] = [
  { key: "time", max: 400 },
  { key: "exposure", max: 220 },
  { key: "orbits", max: 200 },
  { key: "glow", max: 200 },
  { key: "stars", max: 200 },
];

export function ControlsPanel({
  lang,
  t,
  params,
  borders,
  auto,
  layerClassName,
}: {
  lang: Lang;
  t: Space3DStrings;
  params: Params;
  borders: boolean;
  auto: boolean;
  layerClassName: string;
}) {
  return (
    <section className={`${layerClassName} ${styles.panel}`} aria-label={t.panel}>
      <h2>{t.panel}</h2>
      {SLIDERS.map(({ key, max }) => (
        <div key={key} className={styles.row}>
          <label htmlFor={`p-${key}`}>
            {t.params[key]}
            <span>{Math.round(params[key] * 100)}%</span>
          </label>
          <input
            id={`p-${key}`}
            type="range"
            min={0}
            max={max}
            step={1}
            value={Math.round(params[key] * 100)}
            onChange={(e) => setParam(key, Number(e.target.value) / 100)}
          />
        </div>
      ))}
      <div className={styles.buttons}>
        <button
          type="button"
          className={borders ? styles.on : undefined}
          aria-pressed={borders}
          onClick={toggleBorders}
        >
          {lang === "ru" ? "Границы" : "Borders"}
        </button>
        <button
          type="button"
          className={auto ? styles.on : undefined}
          aria-pressed={auto}
          onClick={toggleAuto}
        >
          {t.autoOrbit}
        </button>
        <button
          type="button"
          onClick={() => {
            resetView();
            (Object.keys(DEFAULT_PARAMS) as (keyof Params)[]).forEach((key) =>
              setParam(key, DEFAULT_PARAMS[key]),
            );
          }}
        >
          {t.reset}
        </button>
      </div>

      {/* Сноска под приборами, а не над сценой: масштаб — свойство этой
          модели, и признаваться в нём уместно там же, где её крутят */}
      <p className={styles.note}>{t.scaleNote}</p>
    </section>
  );
}
