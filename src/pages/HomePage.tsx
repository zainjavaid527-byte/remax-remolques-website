import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Hammer,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { getCompanyInfo } from '../data/company';
import { getTrailerCategories } from '../data/categories';
import { getTrailerProducts } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const categories = getTrailerCategories(language);
  const products = getTrailerProducts(language);

  useDocumentTitle(t.home.pageTitle, company.aboutDescription);

  const [activeSlide, setActiveSlide] = useState(0);
  const slides = company.heroSlides;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#090A0D]">
        <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/85 to-[#090A0D]/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-black/30" />
            </div>
          ))}

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-red/40 bg-brand-red/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-red-light backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
                {currentSlide.eyebrow}
              </span>

              <h1 className="mt-5 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl leading-[0.95]">
                {currentSlide.title}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-zinc-200 sm:text-xl">
                {currentSlide.subtitle}.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/remolques"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brand-red/30 transition hover:bg-brand-red-dark"
                >
                  <span>{t.home.exploreTrailers}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur transition hover:border-white/40 hover:bg-white/15"
                >
                  <span>{t.home.requestQuote}</span>
                </Link>

                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-[#4ADE80] transition hover:bg-[#25D366] hover:text-zinc-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Slide Controls */}
            <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-5">
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`${t.home.viewSlide} ${idx + 1}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeSlide
                        ? 'w-10 bg-brand-red'
                        : 'w-4 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label={t.home.prevSlide}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition hover:border-brand-red hover:bg-brand-red"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  aria-label={t.home.nextSlide}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition hover:border-brand-red hover:bg-brand-red"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="border-b border-white/10 bg-[#121419]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="flex items-start gap-4 p-6">
            <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light ring-1 ring-brand-red/30">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                {t.home.pillars.standardTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t.home.pillars.standardDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6">
            <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light ring-1 ring-brand-red/30">
              <Hammer className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                {t.home.pillars.customTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t.home.pillars.customDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6">
            <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light ring-1 ring-brand-red/30">
              <Wrench className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                {t.home.pillars.partsTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t.home.pillars.partsDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6">
            <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light ring-1 ring-brand-red/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                {t.home.pillars.exportTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t.home.pillars.exportDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="industrial-grid border-b border-white/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {t.home.aboutEyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              {company.aboutHeadline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-300">
              {company.aboutDescription}
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#15171D] p-5">
              <p className="font-display text-xl font-bold uppercase tracking-wider text-brand-red-light">
                “{company.slogan}”
              </p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {t.home.aboutBullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/nosotros"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-zinc-200"
              >
                <span>{t.home.learnMore}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/refacciones"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-brand-red"
              >
                <span>{t.home.viewParts}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <img
                  src="/assets/products/producto-maquinaria.jpg"
                  alt={categories[0].name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                  <img
                    src="/assets/products/producto-car-hauler.jpg"
                    alt={categories[2].name}
                    className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-56"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                  <img
                    src="/assets/products/refacciones-catalogo-suministros.jpg"
                    alt={t.home.partsTitle}
                    className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-56"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Product Categories Grid */}
      <section className="border-b border-white/10 bg-[#101216] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
                {t.home.linesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                {t.home.categoriesTitle}
              </h2>
            </div>
            <Link
              to="/remolques"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-red-light transition hover:text-white"
            >
              <span>{t.home.viewAllModels}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Models */}
      <section className="border-b border-white/10 bg-[#0D0E11] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
                {t.home.plantUnitsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                {t.home.featuredTitle}
              </h2>
            </div>
            <Link
              to="/remolques"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-brand-red hover:bg-brand-red"
            >
              <span>{t.home.goToFullCatalog}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Spare Parts Highlight */}
      <section className="border-b border-white/10 bg-[#13151B] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
              <img
                src="/assets/banners/banner-refacciones.jpg"
                alt={t.home.partsTitle}
                className="h-72 w-full object-cover sm:h-80"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {t.home.partsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              {t.home.partsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">{t.home.partsDesc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/refacciones"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-red-dark"
              >
                <span>{t.home.viewPartsCatalog}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#25D366] hover:text-[#4ADE80]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.home.checkStock}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Export Quality / Partner Logos */}
      <section className="border-b border-white/10 bg-[#0D0E11] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {t.home.industryEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              {company.exportHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {company.partnerLogos.map((logo) => (
              <div
                key={logo.id}
                title={logo.subtitle ?? logo.name}
                className="flex h-24 items-center justify-center rounded-xl border border-white/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-red"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#191B22] via-[#14161C] to-[#1E1214] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {t.home.factoryAttentionEyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              {company.ctaHeadline}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
              {t.home.ctaSubtextPrefix} {company.address.full} {t.home.ctaSubtextSuffix}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brand-red/30 transition hover:bg-brand-red-dark"
            >
              <span>{t.home.requestYourQuote}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
              <span>{company.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
