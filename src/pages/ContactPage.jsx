import { useState } from 'react';
import { CalendarCheck, Mail } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactForm from '../components/ContactForm';
import ContactSection from '../components/ContactSection';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('appointment'); // 'appointment' | 'contact'

  return (
    <>
      <SeoHead
        title={t.contactPage.seoTitle}
        description={t.contactPage.seoDesc}
      />

      {/* Page Header */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.nav.contact }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2D6A4F]">
            {t.contactPage.eyebrow}
          </span>
          <h1 className="mt-2.5 max-w-3xl text-4xl font-bold text-[#1B4332] sm:text-5xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525E56] sm:text-lg">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Forms Section */}
      <section id="appointment" className="py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Tab Switcher */}
          <div
            className="mb-7 inline-flex w-full flex-col gap-2 rounded-2xl border border-[#E5DEC9] bg-white p-1.5 sm:w-auto sm:flex-row"
            role="tablist"
            aria-label="Enquiry forms"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'appointment'}
              onClick={() => setActiveTab('appointment')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'appointment'
                  ? 'bg-[#1B4332] text-white shadow-xs'
                  : 'text-[#525E56] hover:text-[#1B4332]'
              }`}
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.tabAppointment}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'contact'}
              onClick={() => setActiveTab('contact')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'contact'
                  ? 'bg-[#1B4332] text-white shadow-xs'
                  : 'text-[#525E56] hover:text-[#1B4332]'
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.tabContact}</span>
            </button>
          </div>

          {activeTab === 'appointment' ? <AppointmentForm /> : <ContactForm />}
        </div>
      </section>

      {/* Address, Timings & Map */}
      <section className="border-t border-[#E5DEC9]/70 bg-[#F3EFE6]/50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactSection showMap />
        </div>
      </section>
    </>
  );
}
