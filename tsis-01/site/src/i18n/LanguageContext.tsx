import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Dictionary, Lang } from "./types";
import { kk } from "./kk";
import { ru } from "./ru";
import { en } from "./en";

export const dictionaries: Record<Lang, Dictionary> = { kk, ru, en };
export const languages: { code: Lang; label: string }[] = [
  { code: "kk", label: "ҚАЗ" },
  { code: "ru", label: "РУС" },
  { code: "en", label: "ENG" },
];

interface Ctx { lang: Lang; t: Dictionary; setLang: (l: Lang) => void }
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = dictionaries[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t]);
  const value = useMemo(() => ({ lang, t, setLang }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
