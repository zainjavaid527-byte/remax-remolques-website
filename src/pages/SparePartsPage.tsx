import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CircleDot,
  Cog,
  Disc,
  Expand,
  Layers,
  MessageCircle,
  Phone,
  Shield,
  Wrench,
} from 'lucide-react';
import { getSparePartGroups, getSparePartsGallery } from '../data/spareParts';
import { getCompanyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { SparePartGroup } from '../types';
import { PageHeader } from '../components/PageHeader';
import { Lightbox } from '../components/Lightbox';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function renderGroupIcon(iconName: SparePartGroup['iconName']) {
  const cls = 'h-6 w-6 text-brand-red-light';
  switch (iconName) {
    case 'axle':
      return <Cog className={cls} />;
    case 'suspension':
      return <Layers className={cls} />;
    case 'wrench':
      return <Wrench className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'circle':
      return <Disc className={cls} />;
    case 'layers':
      return <CircleDot className={cls} />;
  }
}

export function SparePartsPage() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const groups = getSparePartGroups(language);
  const gallery = getSparePartsGallery(language);

  useDocumentTitle(t.spareParts.pageTitle, t.spareParts.pageDesc);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow={t.spareParts.eyebrow}
        title={t.spareParts.title}
        subtitle={t.spareParts.subtitle}
        backgroundImage="/assets/banners/banner-refacciones.jpg"
        breadcrumbs={[
          { label: t.nav.home, to: '/' },
          { label: t.spareParts.title },
        ]}
      />

      {/* Spare Parts Catalog Grid */}
      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15171D] p-6 transition hover:border-brand-red/60"
              >
                <div>
                  <div className="inline-flex rounded-xl bg-brand-red/15 p-3 ring-1 ring-brand-red/30">
                    {renderGroupIcon(group.iconName)}
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400">{group.subtitle}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-zinc-200">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={`${company.contact.whatsappUrl}&text=${encodeURIComponent(
                      `${t.spareParts.whatsappPrefillPrefix} ${group.title}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-brand-red hover:bg-brand-red"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.spareParts.quoteLineBtn}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery & Direct Assistance */}
      <section className="border-b border-white/10 bg-[#101216] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gallery.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left transition hover:border-brand-red"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-transparent to-transparent p-3">
                  <span className="text-xs font-medium text-white">{photo.caption}</span>
                  <Expand className="h-4 w-4 shrink-0 text-brand-red-light" />
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {t.spareParts.showroomEyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white">
              {t.spareParts.showroomTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              {t.spareParts.showroomDescPrefix} {company.address.full}.{' '}
              {t.spareParts.showroomDescSuffix}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-[#20bd5b]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp: {company.contact.whatsappDisplay}</span>
              </a>
              <a
                href={company.contact.officePhoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:border-brand-red"
              >
                <Phone className="h-4 w-4 text-brand-red" />
                <span>
                  {t.nav.officeLabel}: {company.contact.officePhone}
                </span>
              </a>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:border-white/40"
              >
                <span>{t.spareParts.contactFormBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        photos={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
