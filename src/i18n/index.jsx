import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './en.json';
import ru from './ru.json';
import he from './he.json';
import ar from './ar.json';

export const LANGS = [
  { code: 'en', label: 'EN', dir: 'ltr' },
  { code: 'ru', label: 'RU', dir: 'ltr' },
  { code: 'he', label: 'HE', dir: 'rtl' },
  { code: 'ar', label: 'AR', dir: 'rtl' },
];

const DICTS = { en, ru, he, ar };
const STORAGE_KEY = 'sheba-cathlab-lang';

// Deep-merge a language over English so missing translations fall back to EN.
function deepMerge(base, over) {
  if (Array.isArray(base) || Array.isArray(over)) return over !== undefined ? over : base;
  if (base && typeof base === 'object' && over && typeof over === 'object') {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k]);
    return out;
  }
  return over !== undefined ? over : base;
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return LANGS.some((l) => l.code === saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const dir = LANGS.find((l) => l.code === lang)?.dir || 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* private mode */ }
  }, [lang, dir]);

  const value = useMemo(() => {
    const d = lang === 'en' ? en : deepMerge(en, DICTS[lang]);
    const t = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), d);
    return { lang, setLang: setLangState, dir, d, t };
  }, [lang, dir]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useI18n must be used inside LangProvider');
  return ctx;
}
