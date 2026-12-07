import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const currentLabel = t('header.languageSwitcher.label');

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-xs transition-colors cursor-pointer text-slate-700"
        title="Switch language"
      >
        <Globe className="w-3.5 h-3.5" />
        <span>{currentLabel}</span>
        <ChevronDown className="w-3 h-3" />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-32 rounded-md border border-slate-200 bg-white shadow-lg z-50">
          {(['zh', 'en'] as const).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLocale(l);
                setOpen(false);
              }}
              className={`block w-full px-3 py-2 text-left text-xs hover:bg-slate-50 transition-colors cursor-pointer ${
                locale === l ? 'text-blue-600 font-semibold bg-blue-50' : 'text-slate-700'
              }`}
            >
              {t(`header.languageSwitcher.menu.${l}` as any)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
