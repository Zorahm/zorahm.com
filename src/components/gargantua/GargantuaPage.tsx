"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getUi, type Lang } from "@/content";
import { EyeIcon, EyeOffIcon } from "../eco/icons";
import { AboutCard } from "./AboutCard";
import { ControlsPanel } from "./ControlsPanel";
import type { Stats } from "./renderer";
import {
  resetScene,
  resetView,
  toggleAuto,
  toggleHidden,
  useGargantuaStore,
} from "./state";
import { TopBar } from "./TopBar";
import styles from "./GargantuaPage.module.css";

// WebGL only exists in a browser; there is nothing to render on the server
const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** Below this width the panel starts closed and opens as a bottom sheet */
const NARROW = "(max-width: 820px)";

const subscribeNarrow = (notify: () => void) => {
  const query = window.matchMedia(NARROW);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const readNarrow = () => window.matchMedia(NARROW).matches;
const noSubscribe = () => () => {};
// iOS Safari has no fullscreen for a page, so the button is not offered there
const readFullscreen = () => document.fullscreenEnabled === true;
const onServer = () => false;

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

/**
 * The /gargantua page: a Schwarzschild black hole traced ray by ray.
 *
 * Nothing that changes per frame is lifted into React. The frame rate is
 * written straight into the nodes through refs: redrawing the tree twice a
 * second for two numbers is not worth a render.
 */
export function GargantuaPage({ lang }: { lang: Lang }) {
  return <GargantuaScene lang={lang} />;
}

function GargantuaScene({ lang }: { lang: Lang }) {
  const t = getUi(lang).gargantua;

  const auto = useGargantuaStore((s) => s.auto);
  const hidden = useGargantuaStore((s) => s.hidden);
  const params = useGargantuaStore((s) => s.params);

  const narrow = useSyncExternalStore(subscribeNarrow, readNarrow, onServer);
  const canFullscreen = useSyncExternalStore(noSubscribe, readFullscreen, onServer);
  // Until someone opens or closes it, the panel follows the screen width
  const [panelChoice, setPanelChoice] = useState<boolean | null>(null);
  const panelOpen = panelChoice ?? !narrow;
  const [aboutOpen, setAboutOpen] = useState(false);

  const fpsRef = useRef<HTMLElement>(null);
  const resRef = useRef<HTMLElement>(null);

  // Leaving the page returns the scene to its opening shot: the state lives
  // in the module and would not reset on its own
  useEffect(() => resetScene, []);

  const onStats = useCallback(({ fps, width, height }: Stats) => {
    if (fpsRef.current) fpsRef.current.textContent = fps.toFixed(0);
    if (resRef.current) resRef.current.textContent = `${width}×${height}`;
  }, []);

  useEffect(() => {
    // The sliders have a keyboard of their own, the buttons have the space bar
    const typing = (e: KeyboardEvent) => {
      const node = e.target as HTMLElement | null;
      return (
        node instanceof HTMLInputElement ||
        (e.key === " " && node instanceof HTMLButtonElement)
      );
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAboutOpen(false);
        return;
      }
      if (typing(e)) return;

      const key = e.key.toLowerCase();
      if (key === "h") toggleHidden();
      else if (key === "r") resetView();
      else if (key === " ") {
        e.preventDefault();
        toggleAuto();
      } else if (key === "f") toggleFullscreen();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const layer = hidden ? `${styles.ui} ${styles.gone}` : styles.ui;

  return (
    <div className={styles.host}>
      <Scene label={t.description} error={t.error} onStats={onStats} />

      <TopBar
        lang={lang}
        layerClassName={layer}
        aboutOpen={aboutOpen}
        canFullscreen={canFullscreen}
        onToggleAbout={() => setAboutOpen((open) => !open)}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Stays on screen when everything else is hidden: on a phone there is
          no H key to bring the interface back */}
      <button
        type="button"
        className={`${styles.iconButton} ${styles.hide}`}
        aria-label={hidden ? t.actions.show : t.actions.hide}
        aria-pressed={hidden}
        onClick={toggleHidden}
      >
        {hidden ? <EyeIcon /> : <EyeOffIcon />}
      </button>

      {aboutOpen && (
        <AboutCard t={t} layerClassName={layer} onClose={() => setAboutOpen(false)} />
      )}

      <div className={`${layer} ${styles.bottomLeft}`}>
        <p className={`${styles.hint} ${styles.hintMouse}`}>
          {t.hint}
          <span className={styles.keys} aria-hidden="true">
            <kbd>H</kbd> {t.keys.hide} <kbd>R</kbd> {t.keys.reset} <kbd>Space</kbd>{" "}
            {t.keys.auto} <kbd>F</kbd> {t.keys.fullscreen}
          </span>
        </p>
        <p className={`${styles.hint} ${styles.hintTouch}`}>{t.hintTouch}</p>
        <p className={styles.stats}>
          <b ref={fpsRef}>–</b> FPS · <span ref={resRef}>–</span>
        </p>
      </div>

      <ControlsPanel
        t={t}
        params={params}
        auto={auto}
        open={panelOpen}
        layerClassName={layer}
        onOpenChange={setPanelChoice}
      />
    </div>
  );
}
