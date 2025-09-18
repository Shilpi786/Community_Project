import React, { createContext, useContext, useMemo, useState } from 'react';

type Lang = 'en' | 'hi' | 'te';

const STRINGS = {
  en: {
    tabs: { home: 'Home', scan: 'Scan', report: 'Report', profile: 'Profile' },
    home: {
      welcome: 'Welcome to Plant Disease Detector',
      tagline: 'Use AI to spot issues early and keep your plants healthy.',
      quickActions: 'Quick Actions',
      takePhoto: '📷 Take Photo',
      takePhotoDesc: 'Use camera for instant check',
      uploadPhoto: '🖼️ Upload Photo',
      uploadPhotoDesc: 'Pick from gallery',
      language: 'Language',
      languageNames: {
        en: 'English',
        hi: 'हिंदी',
        te: 'తెలుగు'
      },
      detectDisease: 'Detect Disease',
      history: 'History',
      help: 'Help',
    },
    scan: {
      title: 'Ready to diagnose',
      instruction: 'Point your camera at a single, well-lit leaf.',
      openCamera: 'Open Camera',
      uploadGallery: 'Upload from Gallery',
    },
    history: { title: 'History', searchPlaceholder: 'Search by disease or date', reopen: 'Reopen', tomato: 'Tomato' },
    result: { 
      aiAssessment: 'AI Assessment', 
      actions: 'Suggested Actions', 
      report: 'Report Details', 
      done: 'Done', 
      voice: '🔊 Voice Output', 
      stop: '⏹️ Stop',
      reviewImage: 'Review Image',
      disease: 'Disease',
      confidence: 'Confidence',
      solutionTreatment: 'Solution / Treatment',
      noImageUploaded: 'No image uploaded',
      earlyBlight: 'Early Blight (Suspected)',
      reportLabels: {
        plant: 'Plant',
        detected: 'Detected',
        severity: 'Severity',
        modelVersion: 'Model Version'
      },
      reportValues: {
        tomato: 'Tomato',
        moderate: 'Moderate',
        version: 'v1.0.0'
      }
    },
    help: { 
      title: 'Help', 
      howTo: 'How to use the app', 
      steps: 'Steps', 
      tips: 'Tips for better accuracy', 
      needMore: 'Need more help?', 
      email: 'Email support@example.com',
      step1: 'Take a clear photo of the plant leaf',
      step2: 'Upload the image to the app',
      step3: 'Wait for AI analysis',
      step4: 'Review the diagnosis and treatment',
      tip1: 'Ensure good lighting when taking photos',
      tip2: 'Focus on a single, well-lit leaf',
      tip3: 'Avoid blurry or dark images',
      tip4: 'Clean the leaf surface before photographing'
    },
    settings: {
      title: 'Settings',
      voice: 'Enable/disable voice output',
      theme: 'Theme',
      voiceOutput: 'Voice Output 🔊',
      lightTheme: 'Light 🌞',
      darkTheme: 'Dark 🌙',
      preferences: 'Preferences',
      notifications: 'Notifications',
      dataSaver: 'Data saver',
      clearHistory: 'Clear history',
      clearHistoryTitle: 'Clear history',
      clearHistoryConfirm: 'Are you sure you want to remove all detections?',
      cancel: 'Cancel',
      clear: 'Clear',
      feedback: 'Feedback',
      about: 'About',
      backgroundColor: 'Background color',
      darkNavy: 'Dark Navy',
      charcoal: 'Charcoal',
      black: 'Black',
      logout: 'Log out',
    },
    profile: { 
      title: 'Profile', 
      view: 'View Profile', 
      edit: 'Edit Profile', 
      editTitle: 'Edit Profile', 
      viewOrEdit: 'View or edit your profile',
      fields: { name: 'Name', state: 'State', district: 'District', address: 'Address', contact: 'Contact' }, 
      save: 'Save',
      details: {
        name: 'Gardener',
        state: 'Telangana',
        district: 'Hyderabad',
        address: '123 Green Street',
        contact: '+91 90000 00000'
      }
    },
    common: { help: 'Help', history: 'History' },
    feedback: { title: 'Feedback', rate: 'Rate your experience', comments: 'Comments', placeholder: 'Share your feedback', submit: 'Submit', thankYou: 'Thank you for your feedback!' },
    about: { 
      title: 'About', 
      version: 'Version', 
      contactSupport: 'Contact Support', 
      privacyPolicy: 'Privacy Policy',
      appName: 'Plant Disease Detector',
      description: 'This app helps you identify common plant diseases from leaf images and suggests actionable treatments.'
    },
  },
  hi: {
    tabs: { home: 'होम', scan: 'स्कैन', report: 'रिपोर्ट', profile: 'प्रोफ़ाइल' },
    home: {
      welcome: 'पौधों की बीमारी पहचान में आपका स्वागत है',
      tagline: 'बीमारियों को जल्दी पहचानें और पौधों को स्वस्थ रखें।',
      quickActions: 'त्वरित क्रियाएँ',
      takePhoto: '📷 फोटो लें',
      takePhotoDesc: 'तुरंत जांच के लिए कैमरा',
      uploadPhoto: '🖼️ फोटो अपलोड करें',
      uploadPhotoDesc: 'गैलरी से चुनें',
      language: 'भाषा',
      languageNames: {
        en: 'English',
        hi: 'हिंदी',
        te: 'తెలుగు'
      },
      detectDisease: 'रोग पहचानें',
      history: 'इतिहास',
      help: 'मदद',
    },
    scan: {
      title: 'निदान के लिए तैयार',
      instruction: 'अपने कैमरे को एक अच्छी तरह से रोशन पत्ते पर रखें।',
      openCamera: 'कैमरा खोलें',
      uploadGallery: 'गैलरी से अपलोड करें',
    },
    history: { title: 'इतिहास', searchPlaceholder: 'रोग या तारीख से खोजें', reopen: 'फिर खोलें', tomato: 'टमाटर' },
    result: { 
      aiAssessment: 'एआई मूल्यांकन', 
      actions: 'सुझाए गए कदम', 
      report: 'रिपोर्ट विवरण', 
      done: 'समाप्त', 
      voice: '🔊 वॉइस आउटपुट', 
      stop: '⏹️ रोकें',
      reviewImage: 'छवि की समीक्षा करें',
      disease: 'रोग',
      confidence: 'आत्मविश्वास',
      solutionTreatment: 'समाधान / उपचार',
      noImageUploaded: 'कोई छवि अपलोड नहीं की गई',
      earlyBlight: 'आरंभिक झुलसा (संदिग्ध)',
      reportLabels: {
        plant: 'पौधा',
        detected: 'पता चला',
        severity: 'गंभीरता',
        modelVersion: 'मॉडल संस्करण'
      },
      reportValues: {
        tomato: 'टमाटर',
        moderate: 'मध्यम',
        version: 'v1.0.0'
      }
    },
    help: { 
      title: 'मदद', 
      howTo: 'ऐप का उपयोग कैसे करें', 
      steps: 'कदम', 
      tips: 'बेहतर सटीकता के लिए टिप्स', 
      needMore: 'और मदद चाहिए?', 
      email: 'ईमेल support@example.com',
      step1: 'पौधे की पत्ती की स्पष्ट तस्वीर लें',
      step2: 'छवि को ऐप में अपलोड करें',
      step3: 'AI विश्लेषण का इंतजार करें',
      step4: 'निदान और उपचार की समीक्षा करें',
      tip1: 'तस्वीर लेते समय अच्छी रोशनी सुनिश्चित करें',
      tip2: 'एक अच्छी तरह से रोशन पत्ती पर ध्यान केंद्रित करें',
      tip3: 'धुंधली या अंधेरी छवियों से बचें',
      tip4: 'फोटो लेने से पहले पत्ती की सतह को साफ करें'
    },
    settings: {
      title: 'सेटिंग्स',
      voice: 'वॉइस आउटपुट सक्षम/अक्षम',
      theme: 'थीम',
      voiceOutput: 'वॉइस आउटपुट 🔊',
      lightTheme: 'हल्का 🌞',
      darkTheme: 'अंधेरा 🌙',
      preferences: 'पसंद',
      notifications: 'सूचनाएँ',
      dataSaver: 'डेटा सेवर',
      clearHistory: 'इतिहास साफ़ करें',
      clearHistoryTitle: 'इतिहास साफ़ करें',
      clearHistoryConfirm: 'क्या आप वाकई सभी निदान हटाना चाहते हैं?',
      cancel: 'रद्द करें',
      clear: 'साफ़ करें',
      feedback: 'प्रतिक्रिया',
      about: 'अबाउट',
      backgroundColor: 'पृष्ठभूमि रंग',
      darkNavy: 'गहरा नेवी',
      charcoal: 'कोयला',
      black: 'काला',
      logout: 'लॉग आउट',
    },
    profile: { 
      title: 'प्रोफ़ाइल', 
      view: 'प्रोफ़ाइल देखें', 
      edit: 'प्रोफ़ाइल संपादित करें', 
      editTitle: 'प्रोफ़ाइल संपादन', 
      viewOrEdit: 'अपनी प्रोफ़ाइल देखें या संपादित करें',
      fields: { name: 'नाम', state: 'राज्य', district: 'ज़िला', address: 'पता', contact: 'संपर्क' }, 
      save: 'सहेजें',
      details: {
        name: 'बागवान',
        state: 'तेलंगाना',
        district: 'हैदराबाद',
        address: '123 हरित सड़क',
        contact: '+91 90000 00000'
      }
    },
    common: { help: 'मदद', history: 'इतिहास' },
    feedback: { title: 'प्रतिक्रिया', rate: 'अपने अनुभव को रेट करें', comments: 'टिप्पणियाँ', placeholder: 'अपनी प्रतिक्रिया साझा करें', submit: 'जमा करें', thankYou: 'आपकी प्रतिक्रिया के लिए धन्यवाद!' },
    about: { 
      title: 'अबाउट', 
      version: 'संस्करण', 
      contactSupport: 'सपोर्ट से संपर्क करें', 
      privacyPolicy: 'गोपनीयता नीति',
      appName: 'पौधों की बीमारी पहचानकर्ता',
      description: 'यह ऐप आपको पत्ती की छवियों से सामान्य पौधों की बीमारियों की पहचान करने और कार्रवाई योग्य उपचार सुझाने में मदद करता है।'
    },
  },
  te: {
    tabs: { home: 'హోమ్', scan: 'స్కాన్', report: 'రిపోర్ట్', profile: 'ప్రొఫైల్' },
    home: {
      welcome: 'మొక్కల వ్యాధి గుర్తింపుకు స్వాగతం',
      tagline: 'AI తో త్వరగా గుర్తించి మొక్కలను ఆరోగ్యంగా ఉంచండి.',
      quickActions: 'త్వరిత చర్యలు',
      takePhoto: '📷 ఫోటో తీయండి',
      takePhotoDesc: 'తక్షణ పరీక్షకు కెమెరా',
      uploadPhoto: '🖼️ ఫోటో అప్‌లోడ్',
      uploadPhotoDesc: 'గ్యాలరీ నుండి ఎంచుకోండి',
      language: 'భాష',
      languageNames: {
        en: 'English',
        hi: 'हिंदी',
        te: 'తెలుగు'
      },
      detectDisease: 'వ్యాధి గుర్తించు',
      history: 'చరిత్ర',
      help: 'సహాయం',
    },
    scan: {
      title: 'నిర్ధారణకు సిద్ధంగా ఉన్నారు',
      instruction: 'మీ కెమెరాను ఒక బాగా వెలుతున్న ఆకుపై ఉంచండి.',
      openCamera: 'కెమెరా తెరవండి',
      uploadGallery: 'గ్యాలరీ నుండి అప్‌లోడ్ చేయండి',
    },
    history: { title: 'చరిత్ర', searchPlaceholder: 'రోగం లేదా తేదీ ద్వారా శోధించండి', reopen: 'మళ్లీ తెరవండి', tomato: 'టమాట' },
    result: { 
      aiAssessment: 'AI మూల్యాంకనం', 
      actions: 'సూచించిన చర్యలు', 
      report: 'నివేదిక వివరాలు', 
      done: 'పూర్తయ్యింది', 
      voice: '🔊 వాయిస్ అవుట్పుట్', 
      stop: '⏹️ ఆపు',
      reviewImage: 'చిత్రాన్ని సమీక్షించండి',
      disease: 'వ్యాధి',
      confidence: 'విశ్వాసం',
      solutionTreatment: 'పరిష్కారం / చికిత్స',
      noImageUploaded: 'చిత్రం అప్‌లోడ్ చేయబడలేదు',
      earlyBlight: 'ఆరంభ బ్లైట్ (అనుమానం)',
      reportLabels: {
        plant: 'మొక్క',
        detected: 'గుర్తించబడింది',
        severity: 'తీవ్రత',
        modelVersion: 'మోడల్ వెర్షన్'
      },
      reportValues: {
        tomato: 'టమాట',
        moderate: 'మధ్యస్థ',
        version: 'v1.0.0'
      }
    },
    help: { 
      title: 'సహాయం', 
      howTo: 'యాప్‌ను ఎలా ఉపయోగించాలి', 
      steps: 'దశలు', 
      tips: 'మెరుగైన ఖచ్చితత్వం కోసం చిట్కాలు', 
      needMore: 'ఇంకా సహాయం కావాలా?', 
      email: 'ఈమెయిల్ support@example.com',
      step1: 'మొక్క ఆకు యొక్క స్పష్టమైన ఫోటో తీయండి',
      step2: 'చిత్రాన్ని యాప్‌లో అప్‌లోడ్ చేయండి',
      step3: 'AI విశ్లేషణ కోసం వేచి ఉండండి',
      step4: 'నిర్ధారణ మరియు చికిత్సను సమీక్షించండి',
      tip1: 'ఫోటోలు తీసేటప్పుడు మంచి వెలుతురును నిర్ధారించండి',
      tip2: 'ఒక బాగా వెలుతున్న ఆకుపై దృష్టి పెట్టండి',
      tip3: 'మసక లేదా చీకటి చిత్రాలను నివారించండి',
      tip4: 'ఫోటో తీసే ముందు ఆకు ఉపరితలాన్ని శుభ్రపరచండి'
    },
    settings: {
      title: 'సెట్టింగ్స్',
      voice: 'వాయిస్ అవుట్పుట్ ఆన్/ఆఫ్',
      theme: 'థీమ్',
      voiceOutput: 'వాయిస్ అవుట్పుట్ 🔊',
      lightTheme: 'లైట్ 🌞',
      darkTheme: 'డార్క్ 🌙',
      preferences: 'అభిరుచులు',
      notifications: 'నోటిఫికేషన్లు',
      dataSaver: 'డేటా సేవర్',
      clearHistory: 'చరిత్ర క్లియర్ చేయి',
      clearHistoryTitle: 'చరిత్ర క్లియర్ చేయి',
      clearHistoryConfirm: 'మీరు నిజంగా అన్ని నిర్ధారణలను తొలగించాలనుకుంటున్నారా?',
      cancel: 'రద్దు చేయి',
      clear: 'క్లియర్ చేయి',
      feedback: 'ఫీడ్బ్యాక్',
      about: 'గురించి',
      backgroundColor: 'బ్యాక్‌గ్రౌండ్ రంగు',
      darkNavy: 'డార్క్ నేవీ',
      charcoal: 'చార్కోల్',
      black: 'నలుపు',
      logout: 'లాగ్ అవుట్',
    },
    profile: { 
      title: 'ప్రొఫైల్', 
      view: 'ప్రొఫైల్ చూడండి', 
      edit: 'ప్రొఫైల్ మార్చండి', 
      editTitle: 'ప్రొఫైల్ మార్చండి', 
      viewOrEdit: 'మీ ప్రొఫైల్‌ను చూడండి లేదా మార్చండి',
      fields: { name: 'పేరు', state: 'రాష్ట్రం', district: 'జిల్లా', address: 'చిరునామా', contact: 'సంప్రదింపు' }, 
      save: 'సేవ్',
      details: {
        name: 'తోటమాలి',
        state: 'తెలంగాణ',
        district: 'హైదరాబాద్',
        address: '123 గ్రీన్ స్ట్రీట్',
        contact: '+91 90000 00000'
      }
    },
    common: { help: 'సహాయం', history: 'చరిత్ర' },
    feedback: { title: 'ఫీడ్బ్యాక్', rate: 'మీ అనుభవాన్ని రేట్ చేయండి', comments: 'కామెంట్స్', placeholder: 'మీ ఫీడ్బ్యాక్‌ను పంచుకోండి', submit: 'సబ్మిట్', thankYou: 'మీ ఫీడ్బ్యాక్‌కు ధన్యవాదాలు!' },
    about: { 
      title: 'గురించి', 
      version: 'వెర్షన్', 
      contactSupport: 'సపోర్ట్ ని సంప్రదించండి', 
      privacyPolicy: 'ప్రైవసీ పాలసీ',
      appName: 'మొక్కల వ్యాధి గుర్తింపుదారి',
      description: 'ఈ యాప్ మీకు ఆకు చిత్రాల నుండి సాధారణ మొక్కల వ్యాధులను గుర్తించడంలో మరియు చర్యాత్మక చికిత్సలను సూచించడంలో సహాయపడుతుంది.'
    },
  },
};

type I18nContextValue = { language: Lang; setLanguage: (l: Lang) => void; strings: typeof STRINGS['en'] };

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Lang>('en');
  const value = useMemo(() => ({ language, setLanguage, strings: STRINGS[language] }), [language]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}


