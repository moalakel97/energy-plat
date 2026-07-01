"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";

export function Shell({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);
  const { locale } = useApp();

  return (
    <div className="shell">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      <div
        className={`backdrop ${navOpen ? "show" : ""}`}
        onClick={() => setNavOpen(false)}
        aria-hidden="true"
      />
      <div className="main">
        <Topbar onMenu={() => setNavOpen(true)} />
        {children}
        <footer className="doc-footer">
          <span>© {new Date().getFullYear()} — {t(ui.brand, locale)}</span>
          <span>{t(ui.footerNote, locale)}</span>
        </footer>
      </div>
    </div>
  );
}
