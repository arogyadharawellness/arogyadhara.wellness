/**
 * Centralized business & contact information for Aarogya Dhara.
 * Update values here or replace with a backend configuration response later.
 */
export const SITE_INFO = {
  siteUrl: 'https://www.arogyadharawellness.in',
  brandName: {
    en: 'Aarogya Dhara',
    hi: 'आरोग्य धारा',
  },
  category: {
    en: 'Naturopathy Wellness Center',
    hi: 'प्राकृतिक चिकित्सा एवं कल्याण केंद्र',
  },
  tagline: {
    en: 'Swasth Jeevan... Sukhi Jeevan...',
    hi: 'स्वस्थ जीवन... सुखी जीवन...',
  },
  taglineDevanagari: 'स्वस्थ जीवन... सुखी जीवन...',
  brandMessage: {
    en: 'Prakritik Chikitsa, Behtar Jeevan...',
    hi: 'प्राकृतिक चिकित्सा, बेहतर जीवन...',
  },
  brandMessageDevanagari: 'प्राकृतिक चिकित्सा, बेहतर जीवन...',
  phone: '8224859746',
  phoneFormatted: '+91 82248 59746',
  whatsappCountryCode: '91',
  address: {
    en: 'Sanna Road, Jashpur, Near Bhagat Petrol Pump',
    hi: 'सन्ना रोड, जशपुर, भगत पेट्रोल पंप के पास',
  },
  city: {
    en: 'Jashpur, Chhattisgarh',
    hi: 'जशपुर, छत्तीसगढ़',
  },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Sanna+Road+Jashpur+Near+Bhagat+Petrol+Pump',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Sanna+Road,+Jashpur,+Chhattisgarh&output=embed',
  // Sample clinic timings (placeholder values as requested)
  timings: {
    isSampleNotice: {
      en: 'Sample clinic hours shown — please call or WhatsApp to confirm availability before visiting.',
      hi: 'यह सैंपल क्लिनिक समय है — आने से पहले कृपया कॉल या व्हाट्सएप द्वारा समय की पुष्टि करें।',
    },
    schedule: [
      {
        days: { en: 'Monday – Saturday (Morning)', hi: 'सोमवार – शनिवार (प्रातः)' },
        hours: '08:00 AM – 01:30 PM',
      },
      {
        days: { en: 'Monday – Saturday (Evening)', hi: 'सोमवार – शनिवार (सायं)' },
        hours: '04:00 PM – 07:30 PM',
      },
      {
        days: { en: 'Sunday', hi: 'रविवार' },
        hours: { en: 'Prior Appointment Enquiry Only', hi: 'केवल पूर्व अपॉइंटमेंट पूछताछ पर' },
      },
    ],
  },
  additionalServices: {
    en: 'Diet Consultation and Lifestyle Management',
    hi: 'आहार परामर्श एवं जीवनशैली प्रबंधन',
  },
};

/**
 * Generates a standard WhatsApp click-to-chat URL using the center's number.
 * Always triggered explicitly by user click.
 */
export function buildWhatsAppUrl(message = '') {
  const cleanNumber = `${SITE_INFO.whatsappCountryCode}${SITE_INFO.phone}`;
  if (!message) {
    return `https://wa.me/${cleanNumber}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl() {
  return `tel:+${SITE_INFO.whatsappCountryCode}${SITE_INFO.phone}`;
}
