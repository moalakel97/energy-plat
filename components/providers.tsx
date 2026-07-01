"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Locale } from "@/lib/types";
import { DEFAULT_LOCALE, dirFor } from "@/lib/i18n";

type Theme = "light" | "dark";

interface AppState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const Ctx = createContext<AppState | null>(null);

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within <Providers>");
  return ctx;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [theme, setThemeState] = useState<Theme>("light");

  // Hydrate persisted choices once on mount.
  useEffect(() => {
    const savedLocale = localStorage.getItem("es-locale") as Locale | null;
    const savedTheme = localStorage.getItem("es-theme") as Theme | null;
    if (savedLocale === "ar" || savedLocale === "en") setLocaleState(savedLocale);
    if (savedTheme === "light" || savedTheme === "dark") setThemeState(savedTheme);
  }, []);

  // Reflect locale onto <html> and persist.
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = dirFor(locale);
    localStorage.setItem("es-locale", locale);
  }, [locale]);

  // Reflect theme onto <html> and persist.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("es-theme", theme);
  }, [theme]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleLocale = useCallback(
    () => setLocaleState((p) => (p === "ar" ? "en" : "ar")),
    [],
  );
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === "light" ? "dark" : "light")),
    [],
  );

  return (
    <Ctx.Provider
      value={{ locale, setLocale, toggleLocale, theme, setTheme, toggleTheme }}
    >
      {children}
    </Ctx.Provider>
  );
}
