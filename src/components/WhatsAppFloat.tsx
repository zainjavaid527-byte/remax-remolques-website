import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { COMPANY_STATIC } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppFloat() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.floating.backToTop}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-900/90 text-zinc-200 shadow-lg backdrop-blur transition hover:border-brand-red hover:bg-brand-red hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={COMPANY_STATIC.contact.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t.floating.whatsappAria}
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-zinc-950 shadow-xl shadow-black/40 transition hover:scale-105 hover:bg-[#22c35e]"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
