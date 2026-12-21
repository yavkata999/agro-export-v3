"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore, useState } from "react";
import styles from "@styles/components/layout/Header.module.css";

import { NAV_LINKS, company } from "@content/site";

function subscribeTheme(notify: () => void) {
  window.addEventListener("themechange", notify);
  return () => window.removeEventListener("themechange", notify);
}

function readTheme() {
  return document.documentElement.dataset.theme || "light";
}

/* --- ICONS --- */
const SunIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light");

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new Event("themechange"));
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Storage disabled */
    }
  };

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container">
        <div className={styles.bar}>
          {/* LOGO */}
          <Link
            prefetch={false}
            href="/"
            className={styles.logo}
            onClick={() => setMenuOpen(false)}
          >
            {company.name}
          </Link>

          {/* DESKTOP NAV */}
          <nav className={styles.navDesktop}>
            {NAV_LINKS.map((link) => (
              <Link
                prefetch={false}
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${
                  isActive(link.href) ? styles.navLinkActive : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className={styles.actions}>
            {/* Theme Toggle - Only render icon after mount to prevent hydration error */}
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label="Превключване на тема"
            >
              {theme === "light" ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              className={`${styles.hamburger} ${
                menuOpen ? styles.hamburgerOpen : ""
              }`}
              onClick={toggleMenu}
              ref={menuButton}
              aria-label="Меню"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`${styles.navMobileWrapper} ${
          menuOpen ? styles.navMobileWrapperOpen : ""
        }`}
      >
        <nav className={styles.navMobile}>
          {NAV_LINKS.map((link) => (
            <Link
              prefetch={false}
              key={link.href}
              href={link.href}
              className={`${styles.navMobileLink} ${
                isActive(link.href) ? styles.navMobileLinkActive : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
