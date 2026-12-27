import { Link } from 'react-router-dom';
import { ArrowUpRight, Images } from 'lucide-react';
import { TrailerCategory } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CategoryCardProps {
  category: TrailerCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { t } = useLanguage();

  return (
    <Link
      to={`/categorias/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15171D] transition duration-300 hover:-translate-y-1 hover:border-brand-red/60 hover:shadow-2xl hover:shadow-brand-red/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <img
          src={category.bannerImage}
          alt={category.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#15171D] via-black/30 to-transparent" />
        <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-sm ring-1 ring-white/15">
          <Images className="h-3.5 w-3.5 text-brand-red-light" />
          <span>
            {category.gallery.length} {t.cards.photosSuffix}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white transition group-hover:text-brand-red-light">
            {category.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {category.tagline}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-bold uppercase tracking-wider text-zinc-300 group-hover:text-white">
          <span>{t.cards.exploreCategory}</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-brand-red-light transition group-hover:bg-brand-red group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
