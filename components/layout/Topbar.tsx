"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { pages } from "@/lib/content";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { locale, theme, toggleLocale, toggleTheme } = useApp();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return pages
      .filter((p) => {
        const hay = [
          p.title.ar,
          p.title.en,
          p.summary.ar,
          p.summary.en,
          p.code,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(needle);
      })
      .slice(0, 7);
  }, [q]);

  return (
    <header className="topbar">
      <button
        className="icon-btn menu-btn"
        onClick={onMenu}
        aria-label={t(ui.menu, locale)}
      >
        <Icon name="menu" size={18} />
      </button>

      <div
        className="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
      >
        <Icon name="search" size={16} className="search-ic" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t(ui.search, locale)}
          aria-label={t(ui.search, locale)}
        />
        {focused && q.trim() && (
          <div className="search-results">
            {results.length === 0 ? (
              <div className="search-empty">{t(ui.searchEmpty, locale)}</div>
            ) : (
              results.map((p) => (
                <Link key={p.slug} href={`/docs/${p.slug}`} onClick={() => setQ("")}>
                  <span className="sr-code">{p.code}</span> —{" "}
                  {t(p.title, locale)}
                </Link>
              ))
            )}
          </div>
        )}
      </div>

      <div className="spacer" />

      <button
        className="icon-btn"
        onClick={toggleLocale}
        aria-label={t(ui.toggleLang, locale)}
      >
        <Icon name="globe" size={16} />
        <span>{t(ui.toggleLang, locale)}</span>
      </button>

      <button
        className="icon-btn"
        onClick={() => window.print()}
        aria-label={t(ui.print, locale)}
        title={t(ui.print, locale)}
      >
        <Icon name="printer" size={16} />
      </button>

      <button
        className="icon-btn"
        onClick={toggleTheme}
        aria-label={theme === "light" ? t(ui.themeDark, locale) : t(ui.themeLight, locale)}
        title={theme === "light" ? t(ui.themeDark, locale) : t(ui.themeLight, locale)}
      >
        <Icon name={theme === "light" ? "moon" : "sun"} size={16} />
      </button>
    </header>
  );
}
