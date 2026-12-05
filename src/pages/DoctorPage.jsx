import { Award, Briefcase, CalendarCheck, HeartHandshake, Phone, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import WhatsAppButton from '../components/WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';
import { DOCTOR_DATA } from '../data/doctorData';
import { buildTelUrl } from '../data/siteInfo';

export default function DoctorPage() {
  const { lang, t } = useLanguage();

  const whatsappMsg =
    lang === 'hi'
      ? 'नमस्ते आरोग्य धारा, मुझे डॉ. कृपाचार्य यादव (BNYS) से परामर्श हेतु समय की पूछताछ करनी है।'
      : 'Namaste Aarogya Dhara, I would like to enquire about a consultation with Dr. Kripacharya Yadav (BNYS).';

  return (
    <>
      <SeoHead
        title={t.doctorPage.seoTitle}
        description={t.doctorPage.seoDesc}
        image={DOCTOR_DATA.image.src}
      />

      {/* Top Profile Banner */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.nav.doctor }]} />

          <div className="mt-4 grid items-center gap-10 lg:grid-cols-12">
            {/* Portrait */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-sm">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={DOCTOR_DATA.image.src}
                    alt={DOCTOR_DATA.image.alt[lang]}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Key Credentials */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF3EF] px-4 py-1.5 text-xs font-semibold text-[#1B4332]">
                <Stethoscope className="h-3.5 w-3.5 text-[#2D6A4F]" aria-hidden="true" />
                <span>{t.doctorPage.eyebrow}</span>
              </span>

              <h1 className="mt-4 text-4xl font-bold text-[#1B4332] sm:text-5xl">
                {DOCTOR_DATA.fullTitle[lang]}
              </h1>
              <p className="mt-2 text-lg font-medium text-[#2D6A4F]">
                {DOCTOR_DATA.designation[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 font-semibold text-[#1B4332]">
                  <Briefcase className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
                  <span>{DOCTOR_DATA.experience[lang]}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 font-semibold text-[#1B4332]">
                  <Award className="h-4 w-4 text-[#B59449]" aria-hidden="true" />
                  <span>{DOCTOR_DATA.previousExperience[lang]}</span>
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#525E56]">
                {DOCTOR_DATA.shortIntro[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact#appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
                >
                  <CalendarCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
                  <span>{t.common.bookAppointment}</span>
                </Link>
                <WhatsAppButton
                  message={whatsappMsg}
                  label={t.common.whatsappEnquiry}
                />
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.callNow}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factual Highlights + Biography */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Highlights Table */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-7 shadow-xs">
                <h2 className="text-2xl font-bold text-[#1B4332]">
                  {t.doctorPage.credentialsTitle}
                </h2>
                <dl className="mt-5 space-y-4">
                  {DOCTOR_DATA.highlights.map((item) => (
                    <div
                      key={item.label.en}
                      className="border-b border-[#E5DEC9]/70 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                        {item.label[lang]}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1B4332] sm:text-base">
                        {item.value[lang]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Bio + Diet & Lifestyle */}
            <div className="space-y-6 lg:col-span-7">
              <h2 className="text-3xl font-bold text-[#1B4332]">
                {t.doctorPage.biographyTitle}
              </h2>
              {DOCTOR_DATA.detailedBio[lang].map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#525E56]"
                >
                  {para}
                </p>
              ))}

              <div className="rounded-3xl border border-[#E5DEC9] bg-[#F3EFE6]/70 p-7">
                <div className="flex items-center gap-2.5 text-[#1B4332]">
                  <HeartHandshake className="h-5 w-5 text-[#2D6A4F]" aria-hidden="true" />
                  <h3 className="text-2xl font-bold">
                    {t.doctorPage.dietLifestyleTitle}
                  </h3>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#525E56]">
                  {t.doctorPage.dietLifestyleDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Philosophy */}
      <section className="border-t border-[#E5DEC9]/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={DOCTOR_DATA.philosophy.title[lang]}
            title={`“${DOCTOR_DATA.philosophy.quote[lang]}”`}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {DOCTOR_DATA.philosophy.pillars.map((pillar) => (
              <div
                key={pillar.title.en}
                className="rounded-2xl border border-[#E5DEC9] bg-[#F9FAF8] p-7"
              >
                <h3 className="text-2xl font-semibold text-[#1B4332]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525E56]">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
