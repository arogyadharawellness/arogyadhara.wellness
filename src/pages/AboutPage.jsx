import { Compass, HeartHandshake, Leaf, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import DoctorCard from '../components/DoctorCard';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { MEDIA } from '../data/media';
import { SITE_INFO } from '../data/siteInfo';

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead title={t.aboutPage.seoTitle} description={t.aboutPage.seoDesc} />

      {/* Page Header */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.nav.about }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2D6A4F]">
            {t.aboutPage.eyebrow}
          </span>
          <h1 className="mt-2.5 max-w-3xl text-4xl font-bold text-[#1B4332] sm:text-5xl">
            {t.aboutPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525E56] sm:text-lg">
            {t.aboutPage.intro}
          </p>
        </div>
      </section>

      {/* Philosophy & Image */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={MEDIA.about.src}
                    alt={MEDIA.about.alt[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2D6A4F]">
                <Leaf className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_INFO.taglineDevanagari}</span>
              </span>
              <h2 className="mt-2.5 text-3xl font-bold text-[#1B4332] sm:text-4xl">
                {t.aboutPage.philosophyTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#525E56]">
                {t.aboutPage.philosophyText}
              </p>

              {/* Mission & Vision */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-2xs">
                  <div className="flex items-center gap-2 text-[#1B4332]">
                    <Target className="h-5 w-5 text-[#2D6A4F]" aria-hidden="true" />
                    <h3 className="text-xl font-semibold">
                      {t.aboutPage.missionTitle}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
                    {t.aboutPage.missionText}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-2xs">
                  <div className="flex items-center gap-2 text-[#1B4332]">
                    <Compass className="h-5 w-5 text-[#B59449]" aria-hidden="true" />
                    <h3 className="text-xl font-semibold">
                      {t.aboutPage.visionTitle}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
                    {t.aboutPage.visionText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Natural Wellness Approach */}
      <section className="border-y border-[#E5DEC9]/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={SITE_INFO.brandMessageDevanagari}
            title={t.aboutPage.approachTitle}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.aboutPage.approachItems.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E5DEC9] bg-[#F9FAF8] p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B4332] text-sm font-bold text-[#D4BA7A]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[#1B4332]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525E56]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Introduction */}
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

      {/* Patient Care Commitment & Healthy Lifestyle Awareness */}
      <section className="border-t border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5DEC9] bg-white p-8 shadow-xs">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF3EF] text-[#1B4332]">
                <HeartHandshake className="h-6 w-6 text-[#2D6A4F]" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#1B4332] sm:text-3xl">
                {t.aboutPage.commitmentTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525E56]">
                {t.aboutPage.commitmentText}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5DEC9] bg-white p-8 shadow-xs">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EFE6] text-[#1B4332]">
                <Sparkles className="h-6 w-6 text-[#B59449]" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#1B4332] sm:text-3xl">
                {t.aboutPage.awarenessTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525E56]">
                {t.aboutPage.awarenessText}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
            >
              <ShieldCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
              <span>{t.common.exploreServices}</span>
            </Link>
            <Link
              to="/contact#appointment"
              className="inline-flex items-center rounded-full border border-[#1B4332]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
            >
              {t.common.bookAppointment}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
