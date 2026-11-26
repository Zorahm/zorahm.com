"use client";

import type { GargantuaStrings } from "@/content";
import { CloseIcon, SlidersIcon } from "../eco/icons";
import {
  DEFAULT_PARAMS,
  resetView,
  setParam,
  toggleAuto,
  type Params,
} from "./state";
import styles from "./GargantuaPage.module.css";

type Slider = {
  key: keyof Params;
  min: number;
  max: number;
  step: number;
  /** Everything but the quality is a fraction shown as a percentage */
  percent: boolean;
};

/** Panel sliders: the range each parameter is exposed on */
const SLIDERS: Slider[] = [
  { key: "steps", min: 80, max: 320, step: 10, percent: false },
  { key: "bright", min: 0, max: 250, step: 1, percent: true },
  { key: "spin", min: 0, max: 300, step: 1, percent: true },
  { key: "lens", min: 0, max: 200, step: 1, percent: true },
  { key: "glow", min: 0, max: 200, step: 1, percent: true },
];

export function ControlsPanel({
  t,
  params,
  auto,
  open,
  layerClassName,
  onOpenChange,
}: {
  t: GargantuaStrings;
  params: Params;
  auto: boolean;
  open: boolean;
  layerClassName: string;
  onOpenChange: (open: boolean) => void;
}) {
  if (!open) {
    return (
      <button
        type="button"
        className={`${layerClassName} ${styles.panelOpen}`}
        onClick={() => onOpenChange(true)}
      >
        <SlidersIcon />
        {t.panel}
      </button>
    );
  }

  const resetAll = () => {
    resetView();
    (Object.keys(DEFAULT_PARAMS) as (keyof Params)[]).forEach((key) =>
      setParam(key, DEFAULT_PARAMS[key]),
    );
  };

  return (
    <section className={`${layerClassName} ${styles.panel}`} aria-label={t.panel}>
      <div className={styles.panelHead}>
        <h2 className={styles.label}>{t.panel}</h2>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={t.actions.close}
          onClick={() => onOpenChange(false)}
        >
          <CloseIcon />
        </button>
      </div>

      {SLIDERS.map(({ key, min, max, step, percent }) => {
        const value = percent ? Math.round(params[key] * 100) : Math.round(params[key]);
        return (
          <div key={key} className={styles.row}>
            <label htmlFor={`p-${key}`}>
              {t.params[key]}
              <span>{percent ? `${value}%` : value}</span>
            </label>
            <input
              id={`p-${key}`}
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) =>
                setParam(
                  key,
                  percent ? Number(e.target.value) / 100 : Number(e.target.value),
                )
              }
            />
          </div>
        );
      })}

      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={auto}
          onClick={toggleAuto}
        >
          {t.autoOrbit}
        </button>
        <button type="button" className={styles.secondary} onClick={resetAll}>
          {t.reset}
        </button>
      </div>
    </section>
  );
}
