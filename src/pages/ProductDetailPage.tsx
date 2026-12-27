import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Expand,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { getProductBySlug, getProductsByCategory } from '../data/products';
import { getCompanyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { Lightbox } from '../components/Lightbox';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const product = getProductBySlug(slug, language);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentTitle(
    product
      ? `${product.name} | Remax Remolques`
      : `${t.productDetail.notFoundTitle} | Remax Remolques`,
    product?.summary
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-extrabold uppercase text-white">
          {t.productDetail.notFoundTitle}
        </h1>
        <p className="mt-3 text-zinc-400">{t.productDetail.notFoundDesc}</p>
        <Link
          to="/remolques"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.productDetail.goToCatalog}</span>
        </Link>
      </div>
    );
  }

  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : [{ id: product.slug, src: product.image, alt: product.name, caption: product.name }];
  const activePhoto = gallery[selectedIdx] ?? gallery[0];
  const related = getProductsByCategory(product.categorySlug, language).filter(
    (item) => item.slug !== product.slug
  );

  return (
    <div>
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#121419]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-4 text-xs font-medium text-zinc-400 sm:px-6">
          <Link to="/" className="hover:text-white">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
          <Link to="/remolques" className="hover:text-white">
            {t.nav.trailers}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
          <Link to={`/categorias/${product.categorySlug}`} className="hover:text-white">
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
          <span className="text-brand-red-light">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="border-b border-white/10 py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Interactive Gallery */}
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="aspect-[16/11] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(selectedIdx)}
                aria-label={t.productDetail.expandGallery}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/75 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur transition hover:border-brand-red hover:bg-brand-red"
              >
                <Expand className="h-4 w-4" />
                <span>{t.productDetail.expandGallery}</span>
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {gallery.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedIdx(index)}
                    className={`overflow-hidden rounded-xl border bg-zinc-900 transition ${
                      index === selectedIdx
                        ? 'border-brand-red ring-2 ring-brand-red/50'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Technical Specs */}
          <div className="lg:col-span-5">
            <Link
              to={`/categorias/${product.categorySlug}`}
              className="inline-flex items-center rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-red-light transition hover:bg-brand-red hover:text-white"
            >
              {product.categoryName}
            </Link>

            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              {product.description}
            </p>

            {/* Technical Spec Table */}
            <div className="mt-7 rounded-2xl border border-white/10 bg-[#15171D] p-5">
              <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                {t.productDetail.techSpecsTitle}
              </h2>
              <dl className="mt-3 divide-y divide-white/10 text-sm">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-zinc-400">{spec.label}</dt>
                    <dd className="text-right font-semibold text-zinc-100">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Highlights */}
            <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Direct Quote CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${company.contact.whatsappUrl}&text=${encodeURIComponent(
                  `${t.productDetail.whatsappPrefillPrefix} ${product.name}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-[#20bd5b]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.productDetail.quoteWhatsApp}</span>
              </a>

              <Link
                to={`/contacto?modelo=${encodeURIComponent(product.name)}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-brand-red-dark"
              >
                <span>{t.productDetail.requestQuote}</span>
              </Link>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-zinc-400">
              <span>{t.productDetail.preferPhone}</span>
              <a
                href={company.contact.salesPhones[0].href}
                className="inline-flex items-center gap-1.5 font-bold text-white hover:text-brand-red-light"
              >
                <Phone className="h-3.5 w-3.5 text-brand-red" />
                <span>{company.contact.salesPhones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-[#101216] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">
              {t.productDetail.otherModelsIn} {product.categoryName}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        photos={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
