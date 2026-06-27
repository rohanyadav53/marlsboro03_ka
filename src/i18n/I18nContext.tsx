import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { deepMerge, type Dict } from "./merge";
import { en } from "./locales/en";
import { hi } from "./locales/hi";
import { fr } from "./locales/fr";
import { es } from "./locales/es";
import { de } from "./locales/de";
import { it } from "./locales/it";
import { zh } from "./locales/zh";

export type Lang = "en" | "hi" | "fr" | "es" | "de" | "it" | "zh";

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "hi", label: "हि", name: "हिन्दी" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "es", label: "ES", name: "Español" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "it", label: "IT", name: "Italiano" },
  { code: "zh", label: "中", name: "中文" },
];

// Each language = English with its partial translation merged on top, so any
// untranslated key falls back to English (never a blank).
const DICTS: Record<Lang, Dict> = {
  en,
  hi: deepMerge<Dict>(en, hi),
  fr: deepMerge<Dict>(en, fr),
  es: deepMerge<Dict>(en, es),
  de: deepMerge<Dict>(en, de),
  it: deepMerge<Dict>(en, it),
  zh: deepMerge<Dict>(en, zh),
};

const STORAGE_KEY = "marlsboro-lang";

type I18nValue = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const I18nContext = createContext<I18nValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
  if (saved && saved in DICTS) return saved;
  const nav = window.navigator.language.slice(0, 2) as Lang;
  return nav in DICTS ? nav : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t: DICTS[lang] }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useT(): Dict {
  return useI18n().t;
}
