"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "light";
export type Locale = "es" | "en";

const LOCALE_STORAGE_KEY = "af-portfolio-locale";

interface AppPreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  mounted: boolean;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  locale: "es",
  setLocale: () => {},
  toggleLocale: () => {},
  mounted: false,
});

export function useAppPreferences() {
  return useContext(AppPreferencesContext);
}

export function AppPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    try {
      const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "es" || savedLocale === "en") {
        setLocaleState(savedLocale);
        document.documentElement.lang = savedLocale;
      } else {
        document.documentElement.lang = "es";
      }
    } catch {
      document.documentElement.lang = "es";
    }
    setMounted(true);
  }, []);

  const setTheme = useCallback(() => {
    document.documentElement.dataset.theme = "light";
  }, []);

  const toggleTheme = useCallback(() => {
    document.documentElement.dataset.theme = "light";
  }, []);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage failures in private browsing
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "es" ? "en" : "es";
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures in private browsing
      }
      return next;
    });
  }, []);

  return (
    <AppPreferencesContext.Provider
      value={{
        theme: "light",
        setTheme,
        toggleTheme,
        locale,
        setLocale,
        toggleLocale,
        mounted,
      }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
}
