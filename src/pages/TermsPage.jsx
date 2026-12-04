import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { SITE_INFO } from '../data/siteInfo';

export default function TermsPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={`${t.legal.termsTitle} | ${SITE_INFO.brandName[lang]}`}
        description={
          lang === 'hi'
            ? 'आरोग्य धारा प्राकृतिक चिकित्सा केंद्र की नियम एवं शर्तें।'
            : 'Terms and Conditions for Aarogya Dhara Naturopathy Wellness Center.'
        }
      />

      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.footer.terms }]} />
          <h1 className="mt-2 text-4xl font-bold text-[#1B4332]">
            {t.legal.termsTitle}
          </h1>
          <p className="mt-2 text-sm text-[#525E56]">{t.legal.lastUpdated}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-base leading-relaxed text-[#525E56] sm:px-6 lg:px-8">
          {lang === 'hi' ? (
            <>
              <h2 className="text-2xl font-bold text-[#1B4332]">1. सामान्य जानकारी</h2>
              <p>
                इस वेबसाइट पर दी गई सभी जानकारियाँ प्राकृतिक चिकित्सा, योग, आहार एवं कल्याण सेवाओं के सामान्य परिचय के लिए हैं। इसे व्यक्तिगत चिकित्सकीय आपातकालीन सलाह का विकल्प न मानें।
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">2. अपॉइंटमेंट पूछताछ</h2>
              <p>
                वेबसाइट पर भरा गया अपॉइंटमेंट फॉर्म केवल एक प्रारंभिक पूछताछ (सिमुलेटेड टेम्पलेट) है। केंद्र आने से पहले फोन ({SITE_INFO.phone}) या व्हाट्सएप के माध्यम से समय की पुष्टि करना आवश्यक है।
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">3. केंद्र समय</h2>
              <p>
                वेबसाइट पर प्रदर्शित समय सैंपल जानकारी है और त्योहारों या विशेष परिस्थितियों के अनुसार परिवर्तित हो सकता है।
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-[#1B4332]">1. Informational Purpose</h2>
              <p>
                Content presented on this website provides general educational information about naturopathy, yoga, acupuncture, physiotherapy, panchakarma, and diet & lifestyle management at Aarogya Dhara. It does not substitute for emergency medical care.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">2. Appointment Enquiries</h2>
              <p>
                Submitting the frontend appointment enquiry form on this template does not create a confirmed appointment booking. Please confirm consultation availability directly via phone ({SITE_INFO.phone}) or WhatsApp before visiting.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">3. Sample Clinic Hours</h2>
              <p>
                Clinic timings shown on the website are placeholder hours and may vary depending on physician schedule or holidays.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
