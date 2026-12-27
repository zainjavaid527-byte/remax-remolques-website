import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { getTrailerCategories } from '../data/categories';
import { getTrailerProducts } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProductsPage() {
  const { language, t } = useLanguage();
  const categories = getTrailerCategories(language);
  const products = getTrailerProducts(language);

  useDocumentTitle(t.catalog.pageTitle, t.catalog.pageDesc);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' || product.categorySlug === selectedCategory;
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.summary.toLowerCase().includes(normalized) ||
        product.categoryName.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div>
      <PageHeader
        eyebrow={t.catalog.eyebrow}
        title={t.catalog.title}
        subtitle={t.catalog.subtitle}
        backgroundImage="/assets/banners/hero-custom-designs.jpg"
        breadcrumbs={[
          { label: t.nav.home, to: '/' },
          { label: t.nav.trailers },
        ]}
      />

      {/* Filter & Search Bar */}
      <section className="border-b border-white/10 bg-[#121419] py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-brand-red-light" />
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                selectedCategory === 'all'
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.catalog.allFilter} ({products.length})
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  selectedCategory === category.slug
                    ? 'bg-brand-red text-white shadow'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category.shortName}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchAria}
              className="w-full rounded-xl border border-white/15 bg-[#0B0C0F] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-brand-red focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#15171D] p-12 text-center">
              <p className="font-display text-2xl font-bold uppercase text-white">
                {t.catalog.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-zinc-400">{t.catalog.emptySubtitle}</p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setQuery('');
                  }}
                  className="rounded-lg bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  {t.catalog.resetFilters}
                </button>
                <Link
                  to="/contacto"
                  className="rounded-lg bg-brand-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-red-dark"
                >
                  {t.catalog.quoteCustom}
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category Index */}
      <section className="bg-[#101216] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
            {t.catalog.exploreByCategory}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
