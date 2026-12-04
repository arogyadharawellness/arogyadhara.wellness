import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import DoctorCard from '../components/DoctorCard';
import GalleryGrid from '../components/GalleryGrid';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';
import { DOCTOR_DATA } from '../data/doctorData';
import { MEDIA } from '../data/media';
import { SERVICES_DATA } from '../data/servicesData';
import { SITE_INFO } from '../data/siteInfo';

const WHY_ICONS = [Stethoscope, Award, Leaf, HeartHandshake];

export default function HomePage() {
  const { lang, t } = useLanguage();

  const seoTitle =
    lang === 'hi'
      ? 'आरोग्य धारा वेलनेस सेंटर | प्राकृतिक चिकित्सा केंद्र, जशपुर'
      : 'Aarogya Dhara Wellness Center | Naturopathy Center, Jashpur';

  const seoDesc =
    lang === 'hi'
      ? 'आरोग्य धारा प्राकृतिक चिकित्सा केंद्र, जशपुर — डॉ. कृपाचार्य यादव (BNYS)। प्राकृतिक चिकित्सा, एक्यूपंक्चर, फिजियोथेरेपी, पंचकर्म, डाइट थेरेपी और योग थेरेपी।'
      : 'Aarogya Dhara Naturopathy Wellness Center in Jashpur led by Dr. Kripacharya Yadav (BNYS). Naturopathy, Acupuncture, Physiotherapy, Panchakarma, Diet Therapy & Yoga Therapy.';

  return (
    <>
      <SeoHead title={seoTitle} description={seoDesc} />

      {/* 1–6. Hero Section */}
      <HeroSection />

      {/* 7. Doctor Introduction Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.doctorSectionEyebrow}
            title={t.home.doctorSectionTitle}
          />
          <div className="mt-10">
            <DoctorCard />
          </div>
        </div>
      </section>

      {/* 8. About Aarogya Dhara Section */}
      <section className="border-y border-[#E5DEC9]/70 bg-[#F3EFE6]/55 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={MEDIA.about.src}
                    alt={MEDIA.about.alt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={t.home.aboutEyebrow}
                title={t.home.aboutTitle}
                align="left"
              />
              <p className="mt-5 text-base font-medium leading-relaxed text-[#1B4332] sm:text-lg">
                {t.home.aboutLead}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525E56]">
                {t.home.aboutBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#1B4332]">
                  <ShieldCheck className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
                  <span>{SITE_INFO.taglineDevanagari}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#1B4332]">
                  <Sparkles className="h-4 w-4 text-[#B59449]" aria-hidden="true" />
                  <span>{SITE_INFO.additionalServices[lang]}</span>
                </span>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2D6A4F]"
                >
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Our Services Section (All 6 Services) */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.servicesEyebrow}
            title={t.home.servicesTitle}
            subtitle={t.home.servicesSubtitle}
          />

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
            >
              <span>{t.common.viewAllServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Why Choose Us Section */}
      <section className="border-y border-[#E5DEC9]/70 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.whyEyebrow}
            title={t.home.whyTitle}
            subtitle={t.home.whySubtitle}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.whyPoints.map((point, idx) => {
              const Icon = WHY_ICONS[idx] || CheckCircle2;
              return (
                <div
                  key={point.title}
                  className="rounded-2xl border border-[#E5DEC9] bg-[#F9FAF8] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B4332] text-[#D4BA7A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[#1B4332]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11 & 12. Natural Wellness, Healthy Lifestyle & Doctor Experience */}
      <section className="bg-[#1B4332] py-16 text-white sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.home.lifestyleEyebrow}
                title={t.home.lifestyleTitle}
                align="left"
                light
              />
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {t.home.lifestyleDescription}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {t.home.lifestylePillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-xs"
                  >
                    <h3 className="font-sans text-sm font-semibold text-[#D4BA7A]">
                      {pillar.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Experience Highlight Strip */}
              <div className="mt-8 rounded-2xl border border-[#D4BA7A]/35 bg-[#133124] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4BA7A]">
                  {t.home.experienceEyebrow}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold text-white">
                  {DOCTOR_DATA.fullTitle[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {t.home.experienceDesc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-medium text-[#F3EFE6]">
                  <span className="rounded-full bg-white/10 px-3.5 py-1.5">
                    {DOCTOR_DATA.experienceShort[lang]}
                  </span>
                  <span className="rounded-full bg-white/10 px-3.5 py-1.5">
                    {DOCTOR_DATA.previousExperience[lang]}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#133124] shadow-xl">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={MEDIA.meditation.src}
                    alt={MEDIA.meditation.alt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-display text-2xl font-semibold text-[#F3EFE6]">
                    “{DOCTOR_DATA.philosophy.quote[lang]}”
                  </p>
                  <p className="mt-2 text-xs font-semibold tracking-wide text-[#D4BA7A]">
                    — {DOCTOR_DATA.fullTitle[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Gallery Preview */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.galleryEyebrow}
            title={t.home.galleryTitle}
            subtitle={t.home.gallerySubtitle}
          />

          <div className="mt-10">
            <GalleryGrid limit={6} showFilters={false} />
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
            >
              <span>{t.common.viewGallery}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 14. Appointment Enquiry CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E5DEC9] bg-[#F3EFE6] px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#1B4332] shadow-2xs">
            <CalendarCheck className="h-3.5 w-3.5 text-[#2D6A4F]" aria-hidden="true" />
            <span>{SITE_INFO.additionalServices[lang]}</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold text-[#1B4332] sm:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#525E56]">
            {t.home.ctaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#2D6A4F]"
            >
              <CalendarCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
              <span>{t.common.bookAppointment}</span>
            </Link>
            <WhatsAppButton />
          </div>
        </div>
      </section>

      {/* 15. Contact Information Section */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.contactEyebrow}
            title={t.home.contactTitle}
          />
          <div className="mt-10">
            <ContactSection />
          </div>
        </div>
      </section>
    </>
  );
}
