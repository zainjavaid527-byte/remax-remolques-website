import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TrailerProduct } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ProductCardProps {
  product: TrailerProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15171D] transition duration-300 hover:-translate-y-1 hover:border-brand-red/60 hover:shadow-2xl hover:shadow-black/50">
      <Link to={`/remolques/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#15171D]/90 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-md bg-brand-red/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
          {product.categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link to={`/remolques/${product.slug}`}>
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white transition group-hover:text-brand-red-light">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {product.summary}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-zinc-300">
            {product.specs.slice(0, 2).map((spec) => (
              <li key={spec.label} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" />
                <span>
                  <strong className="text-zinc-200">{spec.label}:</strong> {spec.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Link
            to={`/remolques/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-red"
          >
            <span>{t.cards.viewSpecsGallery}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
