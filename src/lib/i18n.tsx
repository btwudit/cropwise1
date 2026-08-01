import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

/**
 * Language system.
 *
 * Every user-facing string is authored as a bilingual literal, e.g.
 *   t({ hi: "आज के कार्य", en: "Today's Tasks" })
 * so a single tap on the global toggle re-renders the whole interface without a
 * reload. Adding a new language = add a key to `Locale` + the string maps.
 */

export type Locale = "hi" | "en";

export type Bilingual = Partial<Record<Locale, string>> & { hi: string; en: string };

export const LOCALES: { code: Locale; label: string; native: string; initial: string }[] = [
  { code: "hi", label: "हिंदी (Hindi)", native: "हिंदी", initial: "अ" },
  { code: "en", label: "English", native: "English", initial: "E" },
];

type LanguageContextValue = {
  lang: Locale;
  setLang: (lang: Locale) => void;
  toggle: () => void;
  t: (value: Bilingual | string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "cropwise.lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>("hi");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (stored === "hi" || stored === "en") setLangState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "hi" ? "en" : "hi"),
      t: (input) => (typeof input === "string" ? input : (input[lang] ?? input.hi)),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Shorthand for inline bilingual text inside JSX. */
export function T({ hi, en }: { hi: string; en: string }) {
  const { t } = useLang();
  return <>{t({ hi, en })}</>;
}
