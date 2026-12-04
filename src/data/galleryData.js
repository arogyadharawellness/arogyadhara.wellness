import { MEDIA } from './media';

/**
 * Gallery items & category definitions.
 * Covers all 7 requested visual themes:
 * Naturopathy, Yoga and meditation, Physiotherapy, Acupuncture, Panchakarma, Healthy food, Natural wellness.
 */
export const GALLERY_CATEGORIES = [
  { id: 'all', label: { en: 'All', hi: 'सभी' } },
  { id: 'naturopathy', label: { en: 'Naturopathy', hi: 'प्राकृतिक चिकित्सा' } },
  { id: 'yoga', label: { en: 'Yoga & Meditation', hi: 'योग एवं ध्यान' } },
  { id: 'physiotherapy', label: { en: 'Physiotherapy', hi: 'फिजियोथेरेपी' } },
  { id: 'acupuncture', label: { en: 'Acupuncture', hi: 'एक्यूपंक्चर' } },
  { id: 'panchakarma', label: { en: 'Panchakarma', hi: 'पंचकर्म' } },
  { id: 'food', label: { en: 'Healthy Food', hi: 'स्वस्थ आहार' } },
  { id: 'wellness', label: { en: 'Natural Wellness', hi: 'प्राकृतिक परिवेश' } },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'wellness',
    image: MEDIA.hero,
    title: {
      en: 'Serene Wellness Courtyard',
      hi: 'शांत प्राकृतिक कल्याण प्रांगण',
    },
    caption: {
      en: 'Lush greenery and tranquil natural architecture designed for peaceful healing.',
      hi: 'शांतिपूर्ण स्वास्थ्य लाभ के लिए हरियाली से घिरा शांत प्राकृतिक परिवेश।',
    },
  },
  {
    id: 'gal-2',
    category: 'naturopathy',
    image: MEDIA.services.naturopathy,
    title: {
      en: 'Earth & Herbal Naturopathy Care',
      hi: 'मिट्टी एवं औषधीय प्राकृतिक चिकित्सा',
    },
    caption: {
      en: 'Pure clay, river stones, and fresh medicinal leaves prepared for restorative care.',
      hi: 'प्राकृतिक उपचार हेतु शुद्ध मिट्टी, नदी के पत्थर और ताजी औषधीय पत्तियाँ।',
    },
  },
  {
    id: 'gal-3',
    category: 'yoga',
    image: MEDIA.services['yoga-therapy'],
    title: {
      en: 'Sunlit Yoga Therapy Studio',
      hi: 'प्रातःकालीन योग थेरेपी कक्ष',
    },
    caption: {
      en: 'Spacious wooden studio filled with morning light for guided asana and pranayama.',
      hi: 'योगासन और प्राणायाम अभ्यास के लिए प्राकृतिक धूप से युक्त शांत कक्ष।',
    },
  },
  {
    id: 'gal-4',
    category: 'acupuncture',
    image: MEDIA.services.acupuncture,
    title: {
      en: 'Hygienic Acupuncture Suite',
      hi: 'स्वच्छ एक्यूपंक्चर चिकित्सा कक्ष',
    },
    caption: {
      en: 'Sterile, calm meridian therapy setup focused on gentle pain and nerve relief.',
      hi: 'दर्द निवारण और संतुलन हेतु स्वच्छ व आरामदायक एक्यूपंक्चर व्यवस्था।',
    },
  },
  {
    id: 'gal-5',
    category: 'physiotherapy',
    image: MEDIA.services.physiotherapy,
    title: {
      en: 'Physiotherapy & Mobility Studio',
      hi: 'फिजियोथेरेपी एवं गतिशीलता केंद्र',
    },
    caption: {
      en: 'Natural light and structured rehabilitation space for joint and posture care.',
      hi: 'जोड़ों के स्वास्थ्य और मुद्रा सुधार के लिए प्रकाशमय पुनर्वास कक्ष।',
    },
  },
  {
    id: 'gal-6',
    category: 'panchakarma',
    image: MEDIA.services.panchakarma,
    title: {
      en: 'Traditional Panchakarma Suite',
      hi: 'पारंपरिक पंचकर्म उपचार कक्ष',
    },
    caption: {
      en: 'Classic brass vessel and herbal oil preparations for deep relaxation and detox.',
      hi: 'गहरे विश्राम और शरीर शुद्धि के लिए पारंपरिक पंचकर्म एवं शिरोधारा व्यवस्था।',
    },
  },
  {
    id: 'gal-7',
    category: 'food',
    image: MEDIA.services['diet-therapy'],
    title: {
      en: 'Sattvic Diet & Herbal Nutrition',
      hi: 'सात्विक आहार एवं पोषण परामर्श',
    },
    caption: {
      en: 'Seasonal fruits, sprouts, and herbal infusions curated for natural vitality.',
      hi: 'प्राकृतिक ऊर्जा और पाचन सुधार के लिए मौसमी फल, अंकुरित अनाज व हर्बल पेय।',
    },
  },
  {
    id: 'gal-8',
    category: 'yoga',
    image: MEDIA.meditation,
    title: {
      en: 'Morning Pranayama & Meditation',
      hi: 'प्रातःकालीन प्राणायाम एवं ध्यान',
    },
    caption: {
      en: 'Quiet mindfulness sanctuary encouraging calm breathing and mental clarity.',
      hi: 'मानसिक शांति और सचेत श्वास अभ्यास के लिए शांत ध्यान स्थल।',
    },
  },
  {
    id: 'gal-9',
    category: 'wellness',
    image: MEDIA.about,
    title: {
      en: 'Consultation & Herbal Apothecary',
      hi: 'परामर्श एवं प्राकृतिक औषधि कक्ष',
    },
    caption: {
      en: 'Private, welcoming consultation space for personalized wellness planning.',
      hi: 'व्यक्तिगत स्वास्थ्य योजना और परामर्श के लिए शांत व सहज कक्ष।',
    },
  },
];
