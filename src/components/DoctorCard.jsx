import { ArrowRight, Award, Briefcase, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DOCTOR_DATA } from '../data/doctorData';

export default function DoctorCard({ showProfileLink = true }) {
  const { lang, t } = useLanguage();

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-sm">
      <div className="grid items-center lg:grid-cols-12">
        {/* Doctor Portrait */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#EEF3EF] lg:col-span-5 lg:h-full">
          <img
            src={DOCTOR_DATA.image.src}
            alt={DOCTOR_DATA.image.alt[lang]}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Details */}
        <div className="p-7 sm:p-10 lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE6] px-3.5 py-1 text-xs font-semibold text-[#1B4332]">
            <Stethoscope className="h-3.5 w-3.5 text-[#B59449]" aria-hidden="true" />
            <span>{DOCTOR_DATA.designation[lang]}</span>
          </span>

          <h3 className="mt-4 text-3xl font-bold text-[#1B4332] sm:text-4xl">
            {DOCTOR_DATA.fullTitle[lang]}
          </h3>

          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-[#F9FAF8] px-3.5 py-2 font-medium text-[#1B4332]">
              <Briefcase className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
              <span>{DOCTOR_DATA.experience[lang]}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-[#F9FAF8] px-3.5 py-2 font-medium text-[#1B4332]">
              <Award className="h-4 w-4 text-[#B59449]" aria-hidden="true" />
              <span>{DOCTOR_DATA.previousExperience[lang]}</span>
            </span>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#525E56]">
            {DOCTOR_DATA.shortIntro[lang]}
          </p>

          <div className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#F3EFE6]/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              {lang === 'hi' ? 'विशेष परामर्श' : 'Key Consultation Focus'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#1B4332]">
              {DOCTOR_DATA.specialFocus[lang]}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {showProfileLink && (
              <Link
                to="/doctor"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2D6A4F]"
              >
                <span>{t.common.viewDoctorProfile}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/contact#appointment"
              className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
            >
              <span>{t.common.bookAppointment}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
