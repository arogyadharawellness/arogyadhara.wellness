import { CalendarCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA } from '../data/servicesData';

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.servicesPage.seoTitle}
        description={t.servicesPage.seoDesc}
      />

      {/* Header */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.nav.services }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2D6A4F]">
            {t.servicesPage.eyebrow}
          </span>
          <h1 className="mt-2.5 max-w-3xl text-4xl font-bold text-[#1B4332] sm:text-5xl">
            {t.servicesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525E56] sm:text-lg">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Six Service Cards Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Additional Services Highlight */}
          <div className="mt-14 rounded-3xl border border-[#E5DEC9] bg-[#1B4332] p-8 text-white shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4BA7A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t.servicesPage.additionalBannerTitle}</span>
                </span>
                <p className="mt-3 text-lg leading-relaxed text-white/90 sm:text-xl">
                  {t.servicesPage.additionalBannerDesc}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact#appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-white"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.bookAppointment}</span>
                </Link>
                <WhatsAppButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
