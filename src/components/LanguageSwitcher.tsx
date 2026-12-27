import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5"
      role="group"
      aria-label={t.nav.languageLabel}
    >
      {!compact && <Globe className="ml-2 mr-1.5 h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />}
      <button
        type="button"
        onClick={() => setLanguage('es')}
        aria-pressed={language === 'es'}
        data-testid="lang-switch-es"
        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
          language === 'es'
            ? 'bg-brand-red text-white shadow'
            : 'text-zinc-300 hover:text-white'
        }`}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        data-testid="lang-switch-en"
        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
          language === 'en'
            ? 'bg-brand-red text-white shadow'
            : 'text-zinc-300 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}
