import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  backgroundImage: string;
  breadcrumbs: { label: string; to?: string }[];
}

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  backgroundImage,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-zinc-950">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0F] via-[#0B0C0F]/85 to-[#0B0C0F]/60" />
      <div className="industrial-grid relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-400">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />}
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-brand-red-light">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {eyebrow && (
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-red-light">
            {eyebrow}
          </p>
        )}

        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
