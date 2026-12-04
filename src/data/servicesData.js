import { MEDIA } from './media';

/**
 * Structured data for all 6 core services offered at Aarogya Dhara.
 * Used by HomePage, ServicesPage, ServiceDetailPage, and AppointmentForm.
 */
export const SERVICES_DATA = [
  {
    slug: 'naturopathy',
    iconName: 'Leaf',
    name: {
      en: 'Naturopathy',
      hi: 'प्राकृतिक चिकित्सा',
    },
    bilingualTitle: 'Naturopathy (प्राकृतिक चिकित्सा)',
    shortDescription: {
      en: 'Drugless holistic healing utilizing earth, water, air, sunlight, and natural detoxification to awaken self-recovery.',
      hi: 'मिट्टी, जल, वायु, सूर्य प्रकाश और प्राकृतिक शुद्धि के माध्यम से शरीर की स्व-उपचार क्षमता को जाग्रत करने वाली औषधि-रहित चिकित्सा।',
    },
    intro: {
      en: 'Naturopathy views health as harmony with the five great elements of nature. Through gentle, non-invasive therapies, the body clears accumulated toxins and restores vitality.',
      hi: 'प्राकृतिक चिकित्सा पंचमहाभूतों (पृथ्वी, जल, अग्नि, वायु, आकाश) के संतुलन पर आधारित है। यह शरीर से विजातीय तत्वों को बाहर निकालकर प्राकृतिक ऊर्जा का संचार करती है।',
    },
    detailedDescription: [
      {
        en: 'At Aarogya Dhara, our naturopathy protocols are planned after a thorough lifestyle and constitution evaluation by Dr. Kripacharya Yadav (BNYS). Treatments work gently with your physiology rather than forcing short-term suppression of symptoms.',
        hi: 'आरोग्य धारा में डॉ. कृपाचार्य यादव (BNYS) द्वारा आपकी प्रकृति और जीवनशैली के मूल्यांकन के पश्चात प्राकृतिक चिकित्सा की योजना बनाई जाती है। ये उपचार शरीर की प्राकृतिक लय के साथ मिलकर कार्य करते हैं।',
      },
      {
        en: 'Core modalities such as mud packs, therapeutic hydrotherapy baths, hot-and-cold compresses, and restorative relaxation techniques help improve circulation, ease digestive discomfort, calm inflammation, and support sustainable metabolic balance.',
        hi: 'मिट्टी पट्टी, कटि स्नान, वाष्प स्नान, गर्म-ठंडे सेक और विश्राम पद्धतियाँ रक्त संचार को बेहतर बनाती हैं, पाचन को सुधारती हैं और शरीर में संतुलन स्थापित करती हैं।',
      },
    ],
    keyFeatures: {
      en: [
        'Mud therapy & cooling herbal packs',
        'Hydrotherapy (hip bath, spinal bath & steam care)',
        'Gentle toxin elimination and digestive reset',
        '100% drug-free & non-invasive wellness protocols',
        'Integrated with personalized lifestyle guidance',
      ],
      hi: [
        'मिट्टी चिकित्सा एवं शीतल प्राकृतिक लेप',
        'जल चिकित्सा (कटि स्नान, मेरुदंड स्नान एवं वाष्प स्नान)',
        'शरीर के विजातीय तत्वों की सौम्य शुद्धि',
        'पूर्णतः औषधि-रहित एवं सुरक्षित प्राकृतिक उपचार',
        'व्यक्तिगत जीवनशैली सुधार के साथ एकीकृत देखभाल',
      ],
    },
    suitableFor: {
      en: 'Digestive sluggishness, chronic fatigue, stress, skin imbalances, and lifestyle disorders.',
      hi: 'पाचन संबंधी समस्याएँ, पुरानी थकान, तनाव, त्वचा असंतुलन एवं जीवनशैली विकार।',
    },
    image: MEDIA.services.naturopathy,
    relatedSlugs: ['panchakarma', 'diet-therapy', 'yoga-therapy'],
  },
  {
    slug: 'acupuncture',
    iconName: 'Sparkles',
    name: {
      en: 'Acupuncture',
      hi: 'एक्यूपंक्चर',
    },
    bilingualTitle: 'Acupuncture (एक्यूपंक्चर)',
    shortDescription: {
      en: 'Precision meridian therapy aimed at relieving chronic pain, easing nerve tension, and balancing internal energy flow.',
      hi: 'पुराने दर्द, नसों के तनाव से राहत और शरीर की आंतरिक ऊर्जा प्रवाह को संतुलित करने वाली सूक्ष्म बिंदु चिकित्सा।',
    },
    intro: {
      en: 'Rooted in centuries-old meridian wisdom and modern clinical hygiene, acupuncture stimulates specific neuro-vascular points to encourage natural pain relief and functional harmony.',
      hi: 'पारंपरिक ऊर्जा बिंदुओं और आधुनिक स्वच्छता मानकों पर आधारित एक्यूपंक्चर विशिष्ट बिंदुओं को उत्तेजित कर प्राकृतिक दर्द निवारण और संतुलन प्रदान करता है।',
    },
    detailedDescription: [
      {
        en: 'During an acupuncture session at Aarogya Dhara, single-use sterile fine needles or gentle acupressure stimulation are applied to targeted meridian points based on your pain profile and overall constitution.',
        hi: 'आरोग्य धारा में एक्यूपंक्चर सत्र के दौरान आपकी समस्या के अनुसार स्वच्छ, सिंगल-यूज सूक्ष्म सुइयों या कोमल दबाव द्वारा लक्षित बिंदुओं को सक्रिय किया जाता है।',
      },
      {
        en: 'Patients frequently seek acupuncture as a calm, non-pharmacological support for musculoskeletal stiffness, migraine tendencies, sciatica-like discomfort, joint aches, and stress-related sleep disturbances.',
        hi: 'जोड़ों व मांसपेशियों के दर्द, कमर दर्द, सिरदर्द, साइटिका जैसी परेशानी और तनाव से जुड़ी अनिद्रा में यह चिकित्सा अत्यंत सहायक मानी जाती है।',
      },
    ],
    keyFeatures: {
      en: [
        'Strict hygiene with sterile single-use instruments',
        'Targeted relief for neck, back, and joint discomfort',
        'Supports nervous system relaxation and better sleep',
        'Complements physiotherapy and yoga rehabilitation',
        'Calm, quiet clinical environment',
      ],
      hi: [
        'सिंगल-यूज स्टेराइल उपकरणों के साथ पूर्ण स्वच्छता',
        'गर्दन, कमर और जोड़ों के दर्द में लक्षित राहत',
        'तंत्रिका तंत्र को शांत करने और बेहतर नींद में सहायक',
        'फिजियोथेरेपी और योग पुनर्वास के साथ पूरक लाभ',
        'शांत एवं आरामदायक चिकित्सकीय वातावरण',
      ],
    },
    suitableFor: {
      en: 'Back and neck stiffness, joint pain, tension headaches, nerve discomfort, and stress.',
      hi: 'कमर व गर्दन की जकड़न, जोड़ों का दर्द, तनावजनित सिरदर्द एवं नसों की असहजता।',
    },
    image: MEDIA.services.acupuncture,
    relatedSlugs: ['physiotherapy', 'naturopathy', 'yoga-therapy'],
  },
  {
    slug: 'physiotherapy',
    iconName: 'Activity',
    name: {
      en: 'Physiotherapy',
      hi: 'फिजियोथेरेपी',
    },
    bilingualTitle: 'Physiotherapy (फिजियोथेरेपी)',
    shortDescription: {
      en: 'Structured physical rehabilitation to restore joint mobility, build muscular strength, and support pain-free movement.',
      hi: 'जोड़ों की गतिशीलता पुनः प्राप्त करने, मांसपेशियों को मजबूत करने और दर्द-मुक्त चाल के लिए व्यवस्थित भौतिक चिकित्सा।',
    },
    intro: {
      en: 'Movement is essential to living well. Our physiotherapy care combines guided mobility exercises, posture correction, and gentle physical modalities for steady recovery.',
      hi: 'स्वस्थ जीवन के लिए सहज गतिशीलता आवश्यक है। हमारी फिजियोथेरेपी सेवा निर्देशित व्यायाम, मुद्रा सुधार और सुरक्षित भौतिक उपचारों द्वारा सुधार प्रदान करती है।',
    },
    detailedDescription: [
      {
        en: 'Whether recovering from prolonged stiffness, sedentary posture strain, knee pain, or shoulder restriction, structured physiotherapy restores confidence in everyday movement without rushing the body.',
        hi: 'लंबे समय की जकड़न, गलत बैठने की मुद्रा, घुटनों के दर्द या कंधे की गतिशीलता में कमी से उबरने के लिए व्यवस्थित फिजियोथेरेपी दैनिक जीवन में सहजता वापस लाती है।',
      },
      {
        en: 'Each session pairs hands-on mobility guidance with simple, safe home-exercise routines so your progress continues steadily between visits.',
        hi: 'प्रत्येक सत्र में क्लिनिक उपचार के साथ-साथ घर पर करने योग्य सरल व सुरक्षित व्यायामों का मार्गदर्शन भी दिया जाता है।',
      },
    ],
    keyFeatures: {
      en: [
        'Posture and gait assessment for daily ergonomics',
        'Joint mobilization and guided strengthening routines',
        'Support for frozen shoulder, knee pain & lower back strain',
        'Gentle recovery pacing suited to age and fitness level',
        'Practical home-exercise guidance',
      ],
      hi: [
        'दैनिक मुद्रा (Posture) और चाल का मूल्यांकन',
        'जोड़ों की गतिशीलता और मांसपेशियों को सशक्त बनाने के अभ्यास',
        'फ्रोजन शोल्डर, घुटनों व कमर दर्द में सहायक देखभाल',
        'आयु और शारीरिक क्षमता के अनुरूप क्रमिक सुधार',
        'घर पर नियमित अभ्यास हेतु स्पष्ट मार्गदर्शन',
      ],
    },
    suitableFor: {
      en: 'Joint stiffness, frozen shoulder, knee osteoarthritis support, cervical/lumbar strain, and mobility recovery.',
      hi: 'जोड़ों की जकड़न, फ्रोजन शोल्डर, घुटनों का दर्द, सर्वाइकल व कमर दर्द एवं शारीरिक पुनर्वास।',
    },
    image: MEDIA.services.physiotherapy,
    relatedSlugs: ['acupuncture', 'yoga-therapy', 'panchakarma'],
  },
  {
    slug: 'panchakarma',
    iconName: 'Droplets',
    name: {
      en: 'Panchakarma',
      hi: 'पंचकर्म',
    },
    bilingualTitle: 'Panchakarma (पंचकर्म)',
    shortDescription: {
      en: 'Classical rejuvenating and detoxifying therapies designed to cleanse deep-seated impurities and restore balance.',
      hi: 'शरीर के गहरे दोषों की शुद्धि और नवजीवन प्रदान करने वाली पारंपरिक पंचकर्म एवं पुनर्योजी चिकित्सा पद्धतियाँ।',
    },
    intro: {
      en: 'Panchakarma is the time-honored bio-cleansing tradition of holistic Indian healthcare—supporting cellular renewal, mental clarity, and deep relaxation.',
      hi: 'पंचकर्म भारतीय समग्र चिकित्सा की प्राचीन शोधन परंपरा है, जो शरीर की शुद्धि, मानसिक शांति और आंतरिक स्फूर्ति को बढ़ावा देती है।',
    },
    detailedDescription: [
      {
        en: 'At Aarogya Dhara, Panchakarma-inspired restorative therapies are administered in a calm, hygienic environment following proper assessment and preparatory care.',
        hi: 'आरोग्य धारा में पंचकर्म आधारित शोधन और स्नेहन-स्वेदन उपचार स्वच्छ एवं शांत वातावरण में उचित परीक्षण के बाद किए जाते हैं।',
      },
      {
        en: 'Therapeutic oil applications (Abhyanga), soothing herbal steam (Swedana), and calming head-flow therapies help relieve muscular exhaustion, calm agitated nerves, and promote deeper sleep and rejuvenation.',
        hi: 'औषधीय तैल मालिश (अभ्यंग), हर्बल वाष्प (स्वेदन) और शांत करने वाली शिरोधारा जैसी प्रक्रियाएँ थकान दूर कर मन व शरीर को गहरा विश्राम देती हैं।',
      },
    ],
    keyFeatures: {
      en: [
        'Traditional Abhyanga (therapeutic herbal oil massage)',
        'Herbal steam therapy (Swedana) for circulation & detox',
        'Calming restorative protocols for stress and fatigue',
        'Clean, serene, temperature-controlled therapy space',
        'Guided pre- and post-therapy dietary support',
      ],
      hi: [
        'पारंपरिक औषधीय तैल मालिश (अभ्यंग)',
        'रक्त संचार एवं शुद्धि हेतु हर्बल वाष्प (स्वेदन)',
        'तनाव व शारीरिक थकान दूर करने वाले पुनर्योजी उपचार',
        'स्वच्छ, शांत और आरामदायक चिकित्सा कक्ष',
        'उपचार से पूर्व एवं पश्चात उचित आहार मार्गदर्शन',
      ],
    },
    suitableFor: {
      en: 'Chronic stress, muscular fatigue, sleep imbalance, seasonal detoxification, and general rejuvenation.',
      hi: 'दीर्घकालिक तनाव, मांसपेशियों की थकान, अनिद्रा, ऋतु अनुसार शरीर शुद्धि एवं स्वास्थ्य संवर्धन।',
    },
    image: MEDIA.services.panchakarma,
    relatedSlugs: ['naturopathy', 'diet-therapy', 'yoga-therapy'],
  },
  {
    slug: 'diet-therapy',
    iconName: 'Utensils',
    name: {
      en: 'Diet Therapy',
      hi: 'डाइट थेरेपी',
    },
    bilingualTitle: 'Diet Therapy (डाइट थेरेपी)',
    shortDescription: {
      en: 'Personalized nutrition plans, seasonal food guidance, and practical lifestyle management using wholesome everyday foods.',
      hi: 'ताजे व सुपाच्य दैनिक आहार के माध्यम से व्यक्तिगत पोषण योजना, ऋतुचर्या और जीवनशैली प्रबंधन।',
    },
    intro: {
      en: 'Food acts as our primary medicine. Diet Therapy transforms everyday Indian meals into gentle, nourishing support tailored to your health goals.',
      hi: 'उचित आहार ही सर्वोत्तम औषधि है। डाइट थेरेपी आपके दैनिक भारतीय भोजन को आपके स्वास्थ्य लक्ष्यों के अनुरूप संतुलित व पोषक बनाती है।',
    },
    detailedDescription: [
      {
        en: 'Led by Dr. Kripacharya Yadav (BNYS), Diet Consultation and Lifestyle Management at Aarogya Dhara focuses on sustainable eating habits rather than restrictive crash diets.',
        hi: 'डॉ. कृपाचार्य यादव (BNYS) के मार्गदर्शन में आरोग्य धारा में आहार परामर्श एवं जीवनशैली प्रबंधन किसी कठिन परहेज के बजाय टिकाऊ व स्वस्थ खान-पान की आदतों पर केंद्रित है।',
      },
      {
        en: 'We design practical meal timings, natural hydration routines, seasonal fruit/vegetable combinations, and digestive-friendly recipes that seamlessly fit your family kitchen.',
        hi: 'हम आपके परिवार की रसोई के अनुकूल भोजन का समय, प्राकृतिक पेय, मौसमी फल-सब्जियों का संतुलन और सुपाच्य आहार योजना तैयार करते हैं।',
      },
    ],
    keyFeatures: {
      en: [
        'Individualized Diet Consultation & Lifestyle Management',
        'Practical, home-cooked seasonal meal guidance',
        'Digestive-friendly combinations & mindful eating habits',
        'Support for weight balance, blood sugar & acidity care',
        'Clear meal timing and hydration routines',
      ],
      hi: [
        'व्यक्तिगत आहार परामर्श एवं जीवनशैली प्रबंधन',
        'घर के बने मौसमी और सुपाच्य भोजन का व्यावहारिक मार्गदर्शन',
        'पाचन अनुकूल आहार संयोजन और सचेत भोजन की आदतें',
        'वजन संतुलन, शुगर व एसिडिटी प्रबंधन में सहायक',
        'भोजन के सही समय और जल सेवन की स्पष्ट दिनचर्या',
      ],
    },
    suitableFor: {
      en: 'Weight management, digestive acidity/bloating, metabolic wellness, and family preventive nutrition.',
      hi: 'वजन संतुलन, एसिडिटी व पाचन सुधार, चयापचय स्वास्थ्य एवं संपूर्ण परिवार का पोषण।',
    },
    image: MEDIA.services['diet-therapy'],
    relatedSlugs: ['naturopathy', 'yoga-therapy', 'panchakarma'],
  },
  {
    slug: 'yoga-therapy',
    iconName: 'Sun',
    name: {
      en: 'Yoga Therapy',
      hi: 'योग थेरेपी',
    },
    bilingualTitle: 'Yoga Therapy (योग थेरेपी)',
    shortDescription: {
      en: 'Therapeutic asanas, pranayama breathing, and guided relaxation adapted safely to individual body capacity and health needs.',
      hi: 'व्यक्तिगत शारीरिक क्षमता और स्वास्थ्य आवश्यकताओं के अनुसार सुरक्षित योगासन, प्राणायाम और ध्यान अभ्यास।',
    },
    intro: {
      en: 'Beyond general fitness, Yoga Therapy adapts specific postures, breath regulation, and mindfulness practices to support clinical recovery and inner calm.',
      hi: 'सामान्य व्यायाम से बढ़कर, योग थेरेपी विशिष्ट आसनों, प्राणायाम और ध्यान को आपकी शारीरिक स्थिति के अनुरूप ढालकर स्वास्थ्य लाभ प्रदान करती है।',
    },
    detailedDescription: [
      {
        en: 'Drawing from Dr. Kripacharya Yadav’s clinical training and experience as Ex. RMO at Patanjali Yoggram, Haridwar, Yoga Therapy sessions emphasize safe alignment, breath awareness, and gradual progression.',
        hi: 'पतंजलि योगग्राम, हरिद्वार में पूर्व आरएमओ के रूप में डॉ. कृपाचार्य यादव के अनुभव पर आधारित योग थेरेपी सत्र सुरक्षित मुद्रा, श्वास समन्वय और क्रमिक सुधार पर बल देते हैं।',
      },
      {
        en: 'Whether you are a complete beginner, senior citizen, or managing stiffness or stress, sessions include restorative postures, targeted pranayama, and guided relaxation.',
        hi: 'चाहे आप शुरुआती अभ्यासकर्ता हों, वरिष्ठ नागरिक हों या तनाव व जकड़न से जूझ रहे हों, प्रत्येक सत्र में सरल आसन, प्राणायाम और शवासन/ध्यान का समावेश होता है।',
      },
    ],
    keyFeatures: {
      en: [
        'Condition-specific therapeutic asana sequences',
        'Guided Pranayama & respiratory wellness techniques',
        'Stress-release meditation and deep relaxation',
        'Safe modifications for beginners and senior citizens',
        'Builds flexibility, posture, and mental clarity',
      ],
      hi: [
        'स्वास्थ्य आवश्यकता के अनुसार विशिष्ट योगासन क्रम',
        'निर्देशित प्राणायाम एवं श्वसन स्वास्थ्य अभ्यास',
        'तनाव मुक्ति हेतु ध्यान और गहरा विश्राम',
        'शुरुआती लोगों व वरिष्ठ नागरिकों के लिए सुरक्षित रूपांतरण',
        'लचीलापन, सही मुद्रा और मानसिक एकाग्रता में वृद्धि',
      ],
    },
    suitableFor: {
      en: 'Stress & anxiety, back stiffness, respiratory wellness, hormonal balance, and daily vitality.',
      hi: 'तनाव व चिंता, कमर जकड़न, श्वसन स्वास्थ्य, हार्मोनल संतुलन एवं दैनिक स्फूर्ति।',
    },
    image: MEDIA.services['yoga-therapy'],
    relatedSlugs: ['naturopathy', 'physiotherapy', 'diet-therapy'],
  },
];

export function getServiceBySlug(slug) {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
