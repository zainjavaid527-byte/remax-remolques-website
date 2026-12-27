import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  ArrowRight,
} from 'lucide-react';
import { getCompanyInfo } from '../data/company';
import { getTrailerCategories } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { SocialIcon } from './SocialIcon';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);
  const categories = getTrailerCategories(language);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold tracking-wide uppercase transition-colors px-3 py-2 rounded-md ${
      isActive
        ? 'text-white bg-white/10'
        : 'text-zinc-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101216]/95 backdrop-blur-md">
      {/* Top Info Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-[#0A0B0D] text-xs text-zinc-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a
              href={company.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              <span>{company.address.full}</span>
            </a>
            <a
              href={company.contact.emailHref}
              className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-brand-red" />
              <span>{company.contact.email}</span>
            </a>
            <a
              href={company.contact.officePhoneHref}
              className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-brand-red" />
              <span>
                {t.nav.officeLabel}: {company.contact.officePhone}
              </span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">
              {t.nav.followUs}
            </span>
            {company.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-300 transition hover:bg-brand-red hover:text-white"
              >
                <SocialIcon name={social.name} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Remax Remolques">
          <div className="rounded-lg bg-white px-2.5 py-1 shadow-sm ring-1 ring-white/20 transition group-hover:ring-brand-red/60">
            <img
              src={company.logo}
              alt={company.legalBrand}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-lg font-bold uppercase tracking-wider text-white leading-none">
              {company.name}
            </p>
            <p className="text-[11px] font-medium tracking-wide text-zinc-400">
              {t.nav.brandSubtitle}
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/nosotros" className={navLinkClass}>
            {t.nav.about}
          </NavLink>

          {/* Working Remolques Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                location.pathname.startsWith('/remolques') ||
                location.pathname.startsWith('/categorias')
                  ? 'bg-white/10 text-white'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>{t.nav.trailers}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-brand-red' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-[540px]">
                <div className="rounded-xl border border-white/15 bg-[#15171D] p-4 shadow-2xl ring-1 ring-black/40">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div>
                      <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
                        {t.nav.manufacturingLines}
                      </p>
                      <p className="text-xs text-zinc-400">{t.nav.manufacturingSub}</p>
                    </div>
                    <Link
                      to="/remolques"
                      className="inline-flex items-center gap-1 rounded-md bg-brand-red/15 px-2.5 py-1 text-xs font-semibold text-brand-red-light transition hover:bg-brand-red hover:text-white"
                    >
                      {t.nav.viewCatalog} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        to={`/categorias/${category.slug}`}
                        className="group flex items-center gap-3 rounded-lg p-2 transition hover:bg-white/5"
                      >
                        <img
                          src={category.bannerImage}
                          alt={category.name}
                          className="h-10 w-14 rounded-md object-cover ring-1 ring-white/10"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-zinc-100 group-hover:text-brand-red-light">
                            {category.shortName}
                          </p>
                          <p className="truncate text-[11px] text-zinc-400">
                            {category.gallery.length} {t.nav.photosAvailable}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/refacciones" className={navLinkClass}>
            {t.nav.parts}
          </NavLink>
          <NavLink to="/contacto" className={navLinkClass}>
            {t.nav.contact}
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher compact />

          <a
            href={company.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-red/25 transition hover:bg-brand-red-dark"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:border-brand-red lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#12141A] px-4 py-5 lg:hidden max-h-[82vh] overflow-y-auto">
          <div className="mb-4 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              {t.nav.languageLabel}
            </span>
            <LanguageSwitcher />
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <NavLink to="/" end className={navLinkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/nosotros" className={navLinkClass}>
              {t.nav.about}
            </NavLink>
            <NavLink to="/remolques" className={navLinkClass}>
              {t.nav.fullCatalog}
            </NavLink>

            <div className="mt-1 rounded-lg border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-zinc-200"
              >
                <span>{t.nav.trailerCategories}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileCategoriesOpen ? 'rotate-180 text-brand-red' : ''
                  }`}
                />
              </button>
              {mobileCategoriesOpen && (
                <div className="grid grid-cols-1 gap-1 border-t border-white/10 p-2">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      to={`/categorias/${category.slug}`}
                      className="rounded-md px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/refacciones" className={navLinkClass}>
              {t.nav.partsAndSupplies}
            </NavLink>
            <NavLink to="/contacto" className={navLinkClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4">
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-3 text-sm font-bold uppercase tracking-wider text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {t.nav.quoteWhatsApp} ({company.contact.whatsappDisplay})
              </span>
            </a>
            <a
              href={company.contact.officePhoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-200"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              <span>
                {t.nav.officeLabel}: {company.contact.officePhone}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
