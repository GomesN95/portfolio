"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Locale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Arrow } from "@/components/arrow";
import styles from "./header.module.scss";

export function Header({ locale }: { locale: Locale }) {
  const { nav, horizon } = getDictionary(locale);
  const path = usePathname();
  const router = useRouter();
  const root = "/" + locale;
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("horizon");
    } catch { /* Storage can be disabled. */ }
    if (saved === null) {
      const hour = new Date().getHours();
      document.documentElement.toggleAttribute("data-night", hour >= 21 || hour < 6);
    } else {
      document.documentElement.toggleAttribute("data-night", saved === "night");
    }
  }, [locale]);

  function switchTheme() {
    // Enable transitions only after a manual switch, never during hydration.
    document.documentElement.setAttribute("data-theme-motion", "");
    const night = document.documentElement.toggleAttribute("data-night");
    try {
      localStorage.setItem("horizon", night ? "night" : "day");
    } catch { /* Keep the theme for this page only. */ }
  }

  return (
    <header className={styles.header} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menu.current?.focus();
      }
    }}>
      <Link href={root} aria-label={nav.home} className={styles.logo} onClick={() => setOpen(false)}>ng.</Link>
      <button ref={menu} className={styles.menu} aria-label={open ? nav.closeMenu : nav.openMenu}
        aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
      <nav id="navigation" className={open ? styles.open : ""} onClick={() => setOpen(false)}>
        <Link href={root + "/projects"}>{nav.projects}</Link>
        <Link href={root + "/experiences"}>{horizon.career}</Link>
        <Link href={root + "#about"}>{horizon.about}</Link>
        <Link className={styles.extra} href={root + "/education"}>{nav.education}</Link>
        <Link className={styles.extra} href={root + "/skills"}>{nav.skills}</Link>
      </nav>
      <div className={styles.actions}>
        <button onClick={switchTheme} className={styles.theme}>
          <span aria-label={horizon.night} role="img">☾</span>
          <span aria-label={horizon.day} role="img">☀</span>
        </button>
        <select value={locale} aria-label={nav.languageSwitcher} onChange={event => {
          setOpen(false);
          router.push("/" + event.target.value + path.slice(root.length) + window.location.hash);
        }}>
          {locales.map(lang => <option key={lang} value={lang}>{lang.toUpperCase()}</option>)}
        </select>
        <Link className="pill" href={root + "/contact"} onClick={() => setOpen(false)}>{nav.contact} <Arrow /></Link>
      </div>
    </header>
  );
}
