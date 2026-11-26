"use client";

import { createContext, useContext } from "react";
import { getUi, type HomeSectionId, type Lang } from "@/content";
import { useEcoTheme } from "@/lib/ecoTheme";
import { EcoFooter } from "./EcoFooter";
import { EcoHeader } from "./EcoHeader";
import { ReadingProgress } from "./ReadingProgress";
import eco from "./eco.module.css";

const SchemeContext = createContext("system:light");

/**
 * Changes whenever the page's colours may change. Canvas drawings read
 * their colours from CSS and use this to know when to read them again.
 */
export const useScheme = () => useContext(SchemeContext);

export function Mark() {
  return (
    <span className={eco.mark}>
      Z<span className={eco.slash}>\</span>M
    </span>
  );
}

/**
 * Page frame of the ZorahM Ecosystem design: header with navigation,
 * language and theme switches, the page's own sections in <main>, and the
 * footer. Owns the theme, so every page on the design shares one choice.
 */
export function EcoShell({
  lang,
  otherHref,
  current,
  readingProgress = false,
  children,
}: {
  lang: Lang;
  /** The same page in the other language */
  otherHref: string;
  /** The section this page is, marked in the navigation */
  current?: HomeSectionId;
  /** Article pages get a progress line at the top of the viewport */
  readingProgress?: boolean;
  children: React.ReactNode;
}) {
  const { theme, choice, scheme, toggle } = useEcoTheme();
  const ui = getUi(lang);

  return (
    <SchemeContext value={scheme}>
      <div className={eco.page} data-theme={choice ?? undefined}>
        {readingProgress && <ReadingProgress label={ui.shell.readingProgress} />}
        <EcoHeader
          lang={lang}
          otherHref={otherHref}
          current={current}
          theme={theme}
          onToggleTheme={toggle}
        />

        <main>{children}</main>

        <EcoFooter lang={lang} />
      </div>
    </SchemeContext>
  );
}
