import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { getCompanyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface FormState {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
}

export function ContactPage() {
  const { language, t } = useLanguage();
  const company = getCompanyInfo(language);

  useDocumentTitle(
    t.contact.pageTitle,
    `${company.address.full} · ${t.contact.officeCard}: ${company.contact.officePhone}, WhatsApp: ${company.contact.whatsappDisplay}.`
  );

  const [searchParams] = useSearchParams();
  const modeloParam = searchParams.get('modelo');

  const [form, setForm] = useState<FormState>({
    nombre: '',
    email: '',
    asunto: modeloParam ? `${t.contact.prefillSubjectPrefix} ${modeloParam}` : '',
    mensaje: modeloParam ? `${t.contact.prefillMessagePrefix} ${modeloParam}.` : '',
  });
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (modeloParam) {
      setForm((prev) => ({
        ...prev,
        asunto: `${t.contact.prefillSubjectPrefix} ${modeloParam}`,
        mensaje: `${t.contact.prefillMessagePrefix} ${modeloParam}.`,
      }));
    }
  }, [modeloParam, t.contact.prefillSubjectPrefix, t.contact.prefillMessagePrefix]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !form.nombre.trim() ||
      !form.email.trim() ||
      !form.asunto.trim() ||
      !form.mensaje.trim()
    ) {
      setError(t.contact.errorMissing);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError(t.contact.errorInvalidEmail);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappComposedUrl = `${company.contact.whatsappUrl}&text=${encodeURIComponent(
    language === 'es'
      ? `Hola Remax Remolques, soy ${form.nombre || t.contact.whatsappDefaultName}.\nAsunto: ${
          form.asunto || t.contact.whatsappSubjectFallback
        }\nCorreo: ${form.email}\nMensaje: ${form.mensaje}`
      : `Hello Remax Remolques, my name is ${form.nombre || t.contact.whatsappDefaultName}.\nSubject: ${
          form.asunto || t.contact.whatsappSubjectFallback
        }\nEmail: ${form.email}\nMessage: ${form.mensaje}`
  )}`;

  const mailtoComposedUrl = `mailto:${company.contact.email}?subject=${encodeURIComponent(
    form.asunto || t.contact.emailSubjectFallback
  )}&body=${encodeURIComponent(
    `${t.contact.nameLabel.replace(' *', '')}: ${form.nombre}\nEmail: ${form.email}\n\n${form.mensaje}`
  )}`;

  return (
    <div>
      <PageHeader
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        backgroundImage="/assets/banners/banner-contacto.jpg"
        breadcrumbs={[
          { label: t.nav.home, to: '/' },
          { label: t.contact.title },
        ]}
      />

      {/* Contact Info Cards */}
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6">
            <div className="inline-flex rounded-xl bg-brand-red/15 p-3 text-brand-red-light">
              <Phone className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              {t.contact.officeCard}
            </p>
            <a
              href={company.contact.officePhoneHref}
              className="mt-1.5 block font-display text-2xl font-bold text-white hover:text-brand-red-light"
            >
              {company.contact.officePhone}
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6">
            <div className="inline-flex rounded-xl bg-brand-red/15 p-3 text-brand-red-light">
              <Phone className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              {t.contact.salesCard}
            </p>
            <div className="mt-1.5 space-y-1 font-display text-xl font-bold text-white">
              {company.contact.salesPhones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="block hover:text-brand-red-light"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6">
            <div className="inline-flex rounded-xl bg-[#25D366]/15 p-3 text-[#4ADE80]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              {t.contact.whatsappCard}
            </p>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 block font-display text-2xl font-bold text-white hover:text-[#4ADE80]"
            >
              {company.contact.whatsappDisplay}
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6">
            <div className="inline-flex rounded-xl bg-brand-red/15 p-3 text-brand-red-light">
              <Mail className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              {t.contact.emailCard}
            </p>
            <a
              href={company.contact.emailHref}
              className="mt-1.5 block break-all text-base font-semibold text-white hover:text-brand-red-light"
            >
              {company.contact.email}
            </a>
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-extrabold uppercase text-white">
                {t.contact.formTitle}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">{t.contact.formSubtitle}</p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#4ADE80]" />
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-white">
                        {t.contact.successTitle}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-300">
                        {t.contact.successBodyPrefix} <strong>{form.nombre}</strong>.{' '}
                        {t.contact.successBodySuffix}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={whatsappComposedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-[#20bd5b]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{t.contact.sendWhatsApp}</span>
                        </a>
                        <a
                          href={mailtoComposedUrl}
                          className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-red-dark"
                        >
                          <Mail className="h-4 w-4" />
                          <span>{t.contact.sendEmail}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/10"
                        >
                          {t.contact.editMessage}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-brand-red/50 bg-brand-red/15 px-4 py-3 text-sm text-red-200"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-300"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      required
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0C0F] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-brand-red focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-300"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0C0F] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-brand-red focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-asunto"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-300"
                    >
                      {t.contact.subjectLabel}
                    </label>
                    <input
                      id="contact-asunto"
                      type="text"
                      required
                      value={form.asunto}
                      onChange={(e) => setForm({ ...form, asunto: e.target.value })}
                      placeholder={t.contact.subjectPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0C0F] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-brand-red focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mensaje"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-300"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-mensaje"
                      rows={4}
                      required
                      value={form.mensaje}
                      onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0C0F] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-brand-red focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-red/25 transition hover:bg-brand-red-dark"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Location & Map */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#15171D] p-6">
              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-brand-red/15 p-3 text-brand-red-light">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase text-white">
                    {t.contact.locationTitle}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-300">{company.address.full}</p>
                  <a
                    href={company.address.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red-light hover:underline"
                  >
                    <span>{t.contact.openMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
              <iframe
                title={t.contact.mapIframeTitle}
                src={`https://maps.google.com/maps?q=${company.address.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
