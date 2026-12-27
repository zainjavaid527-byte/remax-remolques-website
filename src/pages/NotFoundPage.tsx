import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.notFound.pageTitle);

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="font-display text-6xl font-extrabold text-brand-red">404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold uppercase text-white">
        {t.notFound.title}
      </h1>
      <p className="mt-3 text-zinc-400">{t.notFound.description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.notFound.goHome}</span>
        </Link>
        <Link
          to="/remolques"
          className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          {t.notFound.viewCatalog}
        </Link>
      </div>
    </section>
  );
}
