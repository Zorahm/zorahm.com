"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  HOME_SECTIONS,
  getUi,
  langPath,
  otherLang,
  type HomeSectionId,
  type Lang,
} from "@/content";
import type { Theme } from "@/lib/ecoTheme";
import { Mark } from "./EcoShell";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./icons";
import eco from "./eco.module.css";

// The 3D scene shares the space entry in the bar; the home index lists both
const NAV_SECTIONS = HOME_SECTIONS.filter((section) => section.id !== "space3d");

export function EcoHeader({
  lang,
  otherHref,
  current,
  theme,
  onToggleTheme,
}: {
  lang: Lang;
  otherHref: string;
  current?: HomeSectionId;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const ui = getUi(lang);
  const other = otherLang(lang);
  const [menuOpen, setMenuOpen] = useState(false);
  const tools = useRef<HTMLDivElement>(null);
  const menuPanel = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!tools.current?.contains(target) && !menuPanel.current?.contains(target)) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className={eco.header} data-site-header>
      <Link href={langPath(lang)} className={eco.homeLink} aria-label="ZorahM">
        <Mark />
      </Link>

      <nav className={eco.nav} aria-label={ui.shell.navLabel}>
        {NAV_SECTIONS.map((section) => (
          <Link
            key={section.id}
            href={section.path(lang)}
            className={eco.navLink}
            aria-current={section.id === current ? "page" : undefined}
          >
            {ui.home.sections[section.id].name}
          </Link>
        ))}
      </nav>

      <div className={eco.tools} ref={tools}>
        <nav className={eco.langs} aria-label={ui.switchLanguage}>
          <span className={eco.langActive} aria-current="page">
            {ui.langName}
          </span>
          <Link href={otherHref} hrefLang={other} lang={other} className={eco.langLink}>
            {getUi(other).langName}
          </Link>
        </nav>
        <button
          type="button"
          className={eco.iconButton}
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? ui.shell.themeLight : ui.shell.themeDark}
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
        <button
          ref={menuButton}
          type="button"
          className={`${eco.iconButton} ${eco.menuButton}`}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? ui.shell.closeMenu : ui.shell.menu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav ref={menuPanel} id="site-menu" className={eco.menuPanel} aria-label={ui.shell.navLabel}>
          {NAV_SECTIONS.map((section) => (
            <Link
              key={section.id}
              href={section.path(lang)}
              className={eco.menuLink}
              aria-current={section.id === current ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {ui.home.sections[section.id].name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
