import { ArrowLeft, CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';
import { getServiceBySlug, SERVICES_DATA } from '../data/servicesData';
import { buildTelUrl, SITE_INFO } from '../data/siteInfo';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <>
        <SeoHead
          title={`${t.serviceDetail.notFoundTitle} | ${SITE_INFO.brandName[lang]}`}
          description={t.serviceDetail.notFoundDesc}
        />
        <section className="py-24 text-center">
          <div className="mx-auto max-w-xl px-4">
            <h1 className="text-4xl font-bold text-[#1B4332]">
              {t.serviceDetail.notFoundTitle}
            </h1>
            <p className="mt-3 text-base text-[#525E56]">
              {t.serviceDetail.notFoundDesc}
            </p>
            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.backToServices}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const relatedServices = SERVICES_DATA.filter((item) =>
    service.relatedSlugs.includes(item.slug)
  );

  const whatsappMessage =
    lang === 'hi'
      ? `नमस्ते आरोग्य धारा, मुझे "${service.name.hi} (${service.name.en})" सेवा के बारे में परामर्श एवं अपॉइंटमेंट की जानकारी चाहिए।`
      : `Namaste Aarogya Dhara, I would like to enquire about ${service.name.en} (${service.name.hi}) therapy and available timings.`;

  return (
    <>
      <SeoHead
        title={`${service.name[lang]} | ${
          lang === 'hi' ? 'आरोग्य धारा वेलनेस सेंटर' : 'Aarogya Dhara Wellness Center'
        }`}
        description={service.shortDescription[lang]}
        image={service.image.src}
      />

      {/* Service Banner */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: t.nav.services, to: '/services' },
              { label: service.name[lang] },
            ]}
          />

          <div className="mt-4 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#EEF3EF] px-3.5 py-1 text-xs font-semibold text-[#2D6A4F]">
                {lang === 'en' ? service.name.hi : service.name.en}
              </span>
              <h1 className="mt-3 text-4xl font-bold text-[#1B4332] sm:text-5xl">
                {service.name[lang]}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#525E56] sm:text-lg">
                {service.intro[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact#appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
                >
                  <CalendarCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
                  <span>{t.common.bookAppointment}</span>
                </Link>
                <WhatsAppButton
                  message={whatsappMessage}
                  label={t.common.whatsappEnquiry}
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.image.src}
                    alt={service.image.alt[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description & Key Features */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-6 lg:col-span-7">
              <h2 className="text-3xl font-bold text-[#1B4332]">
                {t.serviceDetail.overviewTitle}
              </h2>
              {service.detailedDescription.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#525E56]"
                >
                  {para[lang]}
                </p>
              ))}

              <div className="rounded-2xl border border-[#E5DEC9] bg-[#F3EFE6]/70 p-6">
                <h3 className="text-xl font-semibold text-[#1B4332]">
                  {t.serviceDetail.suitableTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
                  {service.suitableFor[lang]}
                </p>
              </div>
            </div>

            {/* Right Features & Enquiry CTA */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-7 shadow-xs">
                <h3 className="text-2xl font-bold text-[#1B4332]">
                  {t.serviceDetail.featuresTitle}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.keyFeatures[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#1E2420]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#1B4332] p-7 text-white shadow-sm">
                <h3 className="text-2xl font-bold text-white">
                  {t.serviceDetail.ctaTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {t.serviceDetail.ctaDesc}
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={buildTelUrl()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3EFE6] px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-white"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{t.common.callNow}</span>
                  </a>
                  <WhatsAppButton
                    message={whatsappMessage}
                    label={t.common.whatsappEnquiry}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-[#E5DEC9]/70 bg-[#F3EFE6]/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold text-[#1B4332]">
              {t.serviceDetail.relatedTitle}
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D6A4F] hover:text-[#1B4332]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.backToServices}</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
