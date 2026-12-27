import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Expand, MessageCircle } from 'lucide-react';
import { getCategoryBySlug, getTrailerCategories } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { getCompanyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { ProductCard } from '../components/ProductCard';
import { Lightbox } from '../components/Lightbox';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const categories = getTrailerCategories(language);
  const category = getCategoryBySlug(slug, language);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentTitle(
    category
      ? `${category.name} | Remax Remolques`
      : `${t.categoryPage.notFoundTitle} | Remax Remolques`,
    category?.description
  );

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-extrabold uppercase text-white">
          {t.categoryPage.notFoundTitle}
        </h1>
        <p className="mt-3 text-zinc-400">{t.categoryPage.notFoundDesc}</p>
        <Link
          to="/remolques"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.categoryPage.backToCatalog}</span>
        </Link>
      </div>
    );
  }

  const categoryProducts = getProductsByCategory(category.slug, language);

  return (
    <div>
      <PageHeader
        eyebrow={t.categoryPage.eyebrow}
        title={category.name}
        subtitle={category.tagline}
        backgroundImage={category.bannerImage}
        breadcrumbs={[
          { label: t.nav.home, to: '/' },
          { label: t.nav.trailers, to: '/remolques' },
          { label: category.name },
        ]}
      />

      {/* Category Overview & Specs */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">
              {t.categoryPage.descAndApps}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              {category.description}
            </p>

            <h3 className="mt-8 font-display text-xl font-bold uppercase text-brand-red-light">
              {t.categoryPage.frequentApps}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
              {category.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`${company.contact.whatsappUrl}&text=${encodeURIComponent(
                  `${t.categoryPage.whatsappPrefillPrefix} ${category.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-red-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {t.categoryPage.quoteBtnPrefix} {category.shortName}
                </span>
              </a>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-brand-red"
              >
                <span>{t.categoryPage.contactFormBtn}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#15171D] p-3">
              <img
                src={category.showcaseImage}
                alt={category.name}
                className="w-full rounded-xl object-contain"
              />
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#15171D] p-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                {t.categoryPage.referenceSpecs}
              </h3>
              <dl className="mt-3 divide-y divide-white/10 text-sm">
                {category.featuredSpecs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-zinc-400">{spec.label}</dt>
                    <dd className="text-right font-semibold text-zinc-100">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Models in this Category */}
      {categoryProducts.length > 0 && (
        <section className="border-b border-white/10 bg-[#101216] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">
              {t.categoryPage.modelsInCategory}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categoryProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full Authentic Photo Gallery with Lightbox */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
                {t.categoryPage.plantGalleryEyebrow}
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
                {t.categoryPage.photosOfPrefix} {category.name} ({category.gallery.length})
              </h2>
            </div>
            <p className="text-xs text-zinc-400">{t.categoryPage.clickToExpand}</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {category.gallery.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 text-left transition hover:border-brand-red"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                  <span className="truncate text-xs font-medium text-white">
                    {photo.caption ?? photo.alt}
                  </span>
                  <Expand className="h-4 w-4 shrink-0 text-brand-red-light" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Other Categories Strip */}
      <section className="bg-[#101216] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h3 className="font-display text-xl font-bold uppercase tracking-wider text-zinc-300">
            {t.categoryPage.otherCategories}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  to={`/categorias/${other.slug}`}
                  className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  {other.shortName}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Lightbox
        photos={category.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
