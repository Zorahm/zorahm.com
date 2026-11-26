"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getBodies,
  getUi,
  langPath,
  otherLang,
  space3dPath,
  spacePath,
  type Lang,
} from "@/content";
import { BodyCard } from "./BodyCard";
import { ControlsPanel } from "./ControlsPanel";
import { LoadingOverlay } from "./LoadingOverlay";
import type { Stats } from "./renderer";
import {
  releaseRoam,
  resetScene,
  resetView,
  roamKey,
  selectBody3d,
  setParam,
  toggleHidden,
  useView3dStore,
} from "./state";
import styles from "./Space3DPage.module.css";

// WebGL живёт только в браузере, на сервере рендерить нечего
const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

/**
 * Страница /space-3d: солнечная система, посчитанная лучами.
 *
 * Всё, что меняется каждый кадр, сюда не поднимается. Частота кадров
 * пишется прямо в узлы через ссылки, минуя React: перерисовывать дерево
 * дважды в секунду ради двух чисел незачем.
 */
export function Space3DPage({ lang }: { lang: Lang }) {
  return <Space3DScene lang={lang} />;
}

function Space3DScene({ lang }: { lang: Lang }) {
  const bodies = getBodies(lang);
  const ui = getUi(lang);
  const t = ui.space3d;
  const other = otherLang(lang);
  const otherUi = getUi(other);

  const selected = useView3dStore((s) => s.selected);
  const auto = useView3dStore((s) => s.auto);
  const borders = useView3dStore((s) => s.borders);
  const hidden = useView3dStore((s) => s.hidden);
  const params = useView3dStore((s) => s.params);
  const body = selected >= 0 ? bodies[selected] : null;

  const fpsRef = useRef<HTMLElement>(null);
  const resRef = useRef<HTMLElement>(null);
  const savedTimeRef = useRef(1);

  /**
   * Экран сборки. Три состояния, а не два: между «собралось» и «убрано»
   * лежит полсекунды затухания, и всё это время экран обязан оставаться
   * в разметке — иначе он не растворится, а исчезнет щелчком.
   */
  const [build, setBuild] = useState<"running" | "fading" | "done">("running");
  /** Долгая ли сборка. По ней показывается объяснение */
  const [slow, setSlow] = useState(false);

  // Уходя со страницы, возвращаем сцену к обзору: состояние живёт в модуле
  // и само по себе не сбросится
  useEffect(() => resetScene, []);

  useEffect(() => {
    if (build !== "running") return;
    const timer = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(timer);
  }, [build]);

  useEffect(() => {
    if (build !== "fading") return;
    const timer = window.setTimeout(() => setBuild("done"), 600);
    return () => window.clearTimeout(timer);
  }, [build]);

  const onSettled = useCallback(() => {
    setBuild((phase) => (phase === "running" ? "fading" : phase));
  }, []);

  const onStats = useCallback(({ fps, width, height }: Stats) => {
    if (fpsRef.current) fpsRef.current.textContent = fps.toFixed(0);
    if (resRef.current) resRef.current.textContent = `${width}×${height}`;
  }, []);

  useEffect(() => {
    // Ползунки живут своей клавиатурой, кнопки — пробелом
    const typing = (e: KeyboardEvent) => {
      const node = e.target as HTMLElement | null;
      return (
        node instanceof HTMLInputElement ||
        (e.key === " " && node instanceof HTMLButtonElement)
      );
    };

    const onKey = (e: KeyboardEvent) => {
      if (typing(e)) return;

      const key = e.key.toLowerCase();
      // Полёт разбирает свои клавиши сам и держит их до отпускания
      if (roamKey(key, true)) return;

      if (key === "escape" || key === "r") {
        selectBody3d(-1);
        resetView();
      } else if (key === "h") {
        toggleHidden();
      } else if (key === " ") {
        e.preventDefault();
        const currentTime = useView3dStore.getState().params.time;
        if (currentTime > 0) {
          savedTimeRef.current = currentTime;
          setParam("time", 0);
        } else {
          setParam("time", savedTimeRef.current > 0 ? savedTimeRef.current : 1);
        }
      } else if (key === "tab") {
        e.preventDefault();
        const sel = useView3dStore.getState().selected;
        const count = bodies.length;
        const next = e.shiftKey
          ? sel <= 0
            ? count - 1
            : sel - 1
          : sel < 0
            ? 0
            : (sel + 1) % count;
        selectBody3d(next);
      } else if (/^[1-9]$/.test(key)) {
        const idx = Number(key) - 1;
        if (idx < bodies.length) {
          selectBody3d(idx);
        }
      } else if (key === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => roamKey(e.key.toLowerCase(), false);
    const onBlur = () => releaseRoam();

    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [bodies.length]);

  const ui_ = hidden ? `${styles.ui} ${styles.gone}` : styles.ui;

  return (
    <div className={styles.host}>
      <Scene3D
        label={t.description}
        error={t.error}
        onStats={onStats}
        onSettled={onSettled}
      />

      {build !== "done" && (
        <LoadingOverlay fading={build === "fading"} slow={slow} loading={t.loading} />
      )}

      <div className={`${ui_} ${styles.brand}`}>
        <Link href={langPath(lang)} className={styles.mark}>
          Z<span>\</span>M
        </Link>
        <h1 className={styles.status}>{body ? body.name : t.overview}</h1>
        <p className={styles.subtitle}>{t.subtitle}</p>
      </div>

      <div className={`${ui_} ${styles.corner}`}>
        <nav className={styles.links} aria-label={ui.switchLanguage}>
          <Link href={spacePath(lang)}>{t.dotsView}</Link>
          <span className={styles.sep} aria-hidden="true">
            ·
          </span>
          <span className={styles.active} aria-current="page">
            {ui.langName}
          </span>
          <span className={styles.sep} aria-hidden="true">
            /
          </span>
          <Link href={space3dPath(other)} hrefLang={other} lang={other}>
            {otherUi.langName}
          </Link>
        </nav>
        <p className={styles.hint} aria-hidden="true">
          {t.hint}
          <span className={styles.keys}>
            {" · "}
            <kbd>WASD/QE</kbd> {t.keys.roam} · <kbd>H</kbd> {t.keys.hide} ·{" "}
            <kbd>R/Esc</kbd> {t.keys.reset} · <kbd>Space</kbd> {lang === "ru" ? "пауза" : "pause"} ·{" "}
            <kbd>1–9/Tab</kbd> · <kbd>F</kbd> {t.keys.fullscreen}
          </span>
        </p>

        <p className={styles.stats}>
          <b ref={fpsRef}>–</b> FPS · <span ref={resRef}>–</span>
        </p>
      </div>

      <ControlsPanel
        lang={lang}
        t={t}
        params={params}
        borders={borders}
        auto={auto}
        layerClassName={ui_}
      />

      <nav className={`${ui_} ${styles.rail}`} aria-label={t.bodiesLabel}>
        {bodies.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={styles.railItem}
            aria-pressed={index === selected}
            onClick={() => selectBody3d(index === selected ? -1 : index)}
          >
            {item.name}
          </button>
        ))}
      </nav>

      <main className={`${ui_} ${styles.main}`} aria-live="polite">
        {body && (
          <BodyCard body={body} backLabel={t.back} onClose={() => selectBody3d(-1)} />
        )}
      </main>
    </div>
  );
}
