import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { SITE_INFO } from '../data/siteInfo';

export default function PrivacyPolicyPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={`${t.legal.privacyTitle} | ${SITE_INFO.brandName[lang]}`}
        description={
          lang === 'hi'
            ? 'आरोग्य धारा प्राकृतिक चिकित्सा केंद्र की गोपनीयता नीति।'
            : 'Privacy Policy for Aarogya Dhara Naturopathy Wellness Center website template.'
        }
      />

      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.footer.privacy }]} />
          <h1 className="mt-2 text-4xl font-bold text-[#1B4332]">
            {t.legal.privacyTitle}
          </h1>
          <p className="mt-2 text-sm text-[#525E56]">{t.legal.lastUpdated}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-base leading-relaxed text-[#525E56] sm:px-6 lg:px-8">
          {lang === 'hi' ? (
            <>
              {/* <p>
                यह वेबसाइट <strong>आरोग्य धारा प्राकृतिक चिकित्सा एवं कल्याण केंद्र</strong> के लिए एक फ्रंटएंड वेबसाइट टेम्पलेट है। इस टेम्पलेट संस्करण में कोई बैकएंड सर्वर या डेटाबेस जुड़ा नहीं है।
              </p> */}
              <h2 className="text-2xl font-bold text-[#1B4332]">1. फॉर्म एवं स्थानीय सिमुलेशन</h2>
              <p>
                अपॉइंटमेंट पूछताछ या संपर्क फॉर्म में भरी गई जानकारी केवल आपके ब्राउज़र में स्थानीय सत्यापन और सिमुलेशन के लिए उपयोग होती है। कोई भी व्यक्तिगत जानकारी किसी बाहरी सर्वर पर संग्रहीत नहीं की जाती है।
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">2. भाषा प्राथमिकता</h2>
              <p>
                आपकी चुनी गई भाषा (अंग्रेजी या हिंदी) केवल सुविधा के लिए आपके ब्राउज़र के Local Storage में सुरक्षित रखी जाती है।
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">3. व्हाट्सएप एवं बाहरी लिंक</h2>
              <p>
                व्हाट्सएप या गूगल मैप्स लिंक पर क्लिक करने पर आप संबंधित सेवा के आधिकारिक प्लेटफॉर्म पर जाते हैं, जहाँ उनकी अपनी गोपनीयता नीति लागू होती है।
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">4. संपर्क</h2>
              <p>
                केंद्र का पता: {SITE_INFO.address.hi} • संपर्क नंबर: {SITE_INFO.phone}
              </p>
            </>
          ) : (
            <>
              <p>
                This website serves as a frontend-only website template for{' '}
                <strong>Aarogya Dhara Naturopathy Wellness Center</strong>. In this template version, no backend server, database, or analytics tracker is connected.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">1. Forms & Simulated Enquiries</h2>
              <p>
                Information entered in the Appointment Enquiry or Contact forms is validated and simulated strictly inside your browser session. No personal or health information is transmitted to or stored on any external database.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">2. Language Preference</h2>
              <p>
                Your selected display language (English or Hindi) is saved locally in your browser&apos;s storage solely to remember your viewing preference.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">3. WhatsApp & External Links</h2>
              <p>
                Clicking WhatsApp or Google Maps links opens those external services directly upon your action and is governed by their respective privacy policies.
              </p>
              <h2 className="text-2xl font-bold text-[#1B4332]">4. Contact Information</h2>
              <p>
                Center Address: {SITE_INFO.address.en} • Phone: {SITE_INFO.phone}
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
