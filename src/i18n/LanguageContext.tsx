import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { zh, en, type Dict, type TKey } from './dict';
import type { Locale } from './types';

type LanguageContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: TKey, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'bidcraft.locale';
const DICTS = { zh, en } as const;

function resolve(dict: Dict, key: string): string {
  const parts = key.split('.');
  let current: any = dict;
  for (const part of parts) {
    current = current?.[part];
    if (current === undefined) break;
  }
  if (typeof current !== 'string') {
    if (import.meta.env.DEV) {
      console.warn('[i18n] missing key:', key);
    }
    return key; // dev 模式漏翻直接返回 key,肉眼可见
  }
  return current;
}

function interpolate(s: string, vars?: Record<string, string | number>): string {
  if (!vars) return s;
  return s.replace(/\{\{(\w+)\}\}/g, (_, k) => String(vars[k] ?? `{{${k}}}`));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'zh' ? saved : 'zh';
  });

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
  };

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
    document.title = locale === 'en' ? 'BidCraft Studio' : 'BidCraft · 招投标智能协同平台';
  }, [locale]);

  const value = useMemo<LanguageContextValue>(() => {
    const dict = DICTS[locale] as unknown as Dict;
    return {
      locale,
      setLocale,
      t: (key, vars) => interpolate(resolve(dict, key), vars),
    };
  }, [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}

export const useT = () => useLanguage().t;
export const useLocale = () => useLanguage().locale;

// 数据适配器:mock 数据里的 nameZh/nameEn 按 locale 选择
export function pickLocale<T extends Record<string, unknown>, F extends string>(
  item: T,
  field: F,
  locale: Locale
): string {
  const key = (locale === 'en' ? `${field}En` : `${field}Zh`) as keyof T;
  const fallbackKey = field as keyof T;
  const value = item[key] ?? item[fallbackKey];
  return typeof value === 'string' ? value : '';
}

// 数字/日期格式化 helper,确保 locale 参数传入
export function useFormat() {
  const locale = useLocale();
  const tag = locale === 'en' ? 'en-US' : 'zh-CN';

  return useMemo(
    () => ({
      date: (d: Date | string | number) => new Date(d).toLocaleDateString(tag),
      dateTime: (d: Date | string | number) => new Date(d).toLocaleString(tag),
      number: (n: number) => n.toLocaleString(tag),
    }),
    [tag]
  );
}
