import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink, MessageCircle } from 'lucide-react';
import { getCompanyInfo } from '../data/company';
import { getTrailerCategories } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const categories = getTrailerCategories(language);

  return (
    <footer className="border-t border-white/10 bg-[#090A0D] text-zinc-300">
      {/* Motto Banner */}
      <div className="border-b border-white/10 bg-[#111318]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="max-w-2xl">
            <p className="text-sm italic text-zinc-200 sm:text-base">
              “{company.motto.text}”
            </p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-brand-red-light">
              {company.motto.reference}
            </p>
          </div>
          <img
            src={company.motto.emblem}
            alt={t.footer.emblemAlt}
            className="h-9 w-auto opacity-90"
          />
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        {/* Brand Column */}
        <div>
          <Link to="/" className="inline-block rounded-lg bg-white px-3 py-1.5 shadow-sm">
            <img
              src={company.logo}
              alt={company.legalBrand}
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {company.tagline}. {t.footer.descriptionSuffix}
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {company.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <SocialIcon name={social.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
            {t.footer.navigationTitle}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="text-zinc-400 transition hover:text-white">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/nosotros" className="text-zinc-400 transition hover:text-white">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/remolques" className="text-zinc-400 transition hover:text-white">
                {t.nav.fullCatalog}
              </Link>
            </li>
            <li>
              <Link to="/refacciones" className="text-zinc-400 transition hover:text-white">
                {t.nav.partsAndSupplies}
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="text-zinc-400 transition hover:text-white">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories Column */}
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
            {t.footer.categoriesTitle}
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/categorias/${category.slug}`}
                  className="text-zinc-400 transition hover:text-brand-red-light"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
            {t.footer.directContactTitle}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-zinc-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <div>
                <p className="text-zinc-200">{company.address.full}</p>
                <a
                  href={company.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-red-light hover:underline"
                >
                  {t.footer.viewOnMaps} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <div>
                <p>
                  {t.footer.officeLabel}:{' '}
                  <a
                    href={company.contact.officePhoneHref}
                    className="text-zinc-200 hover:text-white"
                  >
                    {company.contact.officePhone}
                  </a>
                </p>
                <p>
                  {t.footer.salesLabel}:{' '}
                  <a
                    href={company.contact.salesPhones[0].href}
                    className="text-zinc-200 hover:text-white"
                  >
                    {company.contact.salesPhones[0].display}
                  </a>{' '}
                  /{' '}
                  <a
                    href={company.contact.salesPhones[1].href}
                    className="text-zinc-200 hover:text-white"
                  >
                    {company.contact.salesPhones[1].display}
                  </a>
                </p>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-brand-red" />
              <a href={company.contact.emailHref} className="text-zinc-200 hover:text-white">
                {company.contact.email}
              </a>
            </li>
            <li>
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-lg bg-[#25D366]/15 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80] ring-1 ring-[#25D366]/30 transition hover:bg-[#25D366] hover:text-black"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {company.contact.whatsappDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 pb-20 text-xs text-zinc-500 sm:flex-row sm:px-6 sm:py-4 sm:pr-44">
          <p>
            {t.footer.copyrightPrefix} {company.copyrightName}
          </p>
          <p>
            {company.legalBrand} · {company.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
