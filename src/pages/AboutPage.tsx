import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Hammer,
  MapPin,
  Settings,
  Wrench,
} from 'lucide-react';
import { getCompanyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);

  useDocumentTitle(t.about.pageTitle, company.aboutDescription);

  return (
    <div>
      <PageHeader
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={company.aboutHeadline}
        backgroundImage="/assets/banners/hero-workshop-trailer.jpg"
        breadcrumbs={[
          { label: t.nav.home, to: '/' },
          { label: t.about.title },
        ]}
      />

      {/* Story & Core Capabilities */}
      <section className="border-b border-white/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {company.legalBrand}
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white">
              {company.tagline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-300">
              {company.aboutDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#15171D] p-5">
                <Hammer className="h-6 w-6 text-brand-red-light" />
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
                  {t.about.capability1Title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">{t.about.capability1Desc}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#15171D] p-5">
                <Settings className="h-6 w-6 text-brand-red-light" />
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
                  {t.about.capability2Title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">{t.about.capability2Desc}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#15171D] p-5">
                <Wrench className="h-6 w-6 text-brand-red-light" />
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
                  {t.about.capability3Title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">{t.about.capability3Desc}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#15171D] p-5">
                <Award className="h-6 w-6 text-brand-red-light" />
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
                  {t.about.capability4Title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">{t.about.capability4Desc}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
              <img
                src="/assets/banners/hero-custom-designs.jpg"
                alt={company.name}
                className="h-80 w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <img
                  src="/assets/banners/banner-galeria-rzr.jpg"
                  alt={company.legalBrand}
                  className="h-44 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                <img
                  src="/assets/banners/banner-refacciones.jpg"
                  alt={t.nav.partsAndSupplies}
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Export Partners & Address */}
      <section className="border-b border-white/10 bg-[#101216] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            {company.exportHeading}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {company.partnerLogos.map((logo) => (
              <div
                key={logo.id}
                title={logo.subtitle ?? logo.name}
                className="flex h-24 items-center justify-center rounded-xl border border-white/10 bg-white p-4"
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

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#15171D] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {t.about.plantTitle}
                </h3>
                <p className="mt-1 text-sm text-zinc-300">{company.address.full}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-red" /> {t.about.officeLabel}:{' '}
                    {company.contact.officePhone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-red" /> {t.about.salesLabel}:{' '}
                    {company.contact.salesPhones.map((p) => p.display).join(' / ')}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-red-dark"
            >
              <span>{t.about.contactNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
