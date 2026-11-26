"use client";

import { useSyncExternalStore } from "react";
import { getContacts, getUi, type Lang } from "@/content";
import { useCopy } from "@/lib/useCopy";
import { Mark } from "./EcoShell";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./icons";
import eco from "./eco.module.css";

const MAIL = "me@zorahm.com";

// The year is read on the client: a static build would freeze it at build
// time. Nothing to subscribe to, it changes once a year.
const noSubscribe = () => () => {};
const currentYear = () => new Date().getFullYear();
const noYearOnServer = () => null;

/**
 * The site's contacts as pills in the footer: Telegram and GitHub open in a
 * new tab, the email address writes a letter and has a copy button beside it.
 */
function FooterContacts({ lang }: { lang: Lang }) {
  const ui = getUi(lang);
  const { copied, copy } = useCopy(1800);

  return (
    <ul className={eco.footerContacts} aria-label={ui.contactsLabel}>
      {getContacts(lang).map((contact) => {
        const mail = contact.href.startsWith("mailto:");
        return (
          <li key={contact.href} className={eco.footerContact}>
            <a
              href={contact.href}
              className={eco.footerLink}
              {...(mail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {mail ? MAIL : contact.label}
              {!mail && <ArrowUpRightIcon />}
            </a>
            {mail && (
              <button
                type="button"
                className={eco.iconButton}
                onClick={() => copy(MAIL)}
                aria-label={copied ? ui.shell.copied : ui.shell.copy}
                title={copied ? ui.shell.copied : ui.shell.copy}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function EcoFooter({ lang }: { lang: Lang }) {
  const year = useSyncExternalStore(noSubscribe, currentYear, noYearOnServer);

  return (
    <footer className={eco.footer}>
      <Mark />
      <FooterContacts lang={lang} />
      <span className={eco.code}>zorahm.com · {year ?? ""}</span>
    </footer>
  );
}
