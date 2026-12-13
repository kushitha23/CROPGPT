import type { SupportedLanguage } from '../types/cropgpt';

export interface UiTranslations {
  nav: {
    home: string;
    aiTools: string;
    cropDoctor: string;
    cropAdvisor: string;
    weather: string;
    marketPrices: string;
    about: string;
    getStarted: string;
    dashboard: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreTools: string;
    getStarted: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  landing: {
    sec1Kicker: string;
    sec1Title: string;
    openWorkspace: string;
    cropDoctorTitle: string;
    cropDoctorDesc: string;
    scanLeaf: string;
    cropAdvisorTitle: string;
    cropAdvisorDesc: string;
    matchCrops: string;
    soilTitle: string;
    soilDesc: string;
    irrigationTitle: string;
    irrigationDesc: string;
    weatherTitle: string;
    weatherDesc: string;
    marketTitle: string;
    marketDesc: string;
    sec2Kicker: string;
    sec2Title: string;
    sec2Desc: string;
    askAssistant: string;
    browseKnowledge: string;
    sec3Kicker: string;
    sec3Title: string;
    openCalendar: string;
    aboutKicker: string;
    aboutTitle: string;
    aboutDesc: string;
    createProfile: string;
  };
  sidebar: {
    dashboard: string;
    cropDoctor: string;
    cropAdvisor: string;
    soilAnalysis: string;
    irrigation: string;
    weather: string;
    chat: string;
    market: string;
    knowledge: string;
    operations: string;
    profile: string;
    workspace: string;
  };
  dashboard: {
    namaste: string;
    title: string;
    setupProfile: string;
    editProfile: string;
    liveWeather: string;
    soilHealth: string;
    cropHealth: string;
    quickAccess: string;
    regionalAlerts: string;
    upcomingTasks: string;
    viewForecast: string;
    analyzeSoil: string;
    openCropDoctor: string;
  };
  common: {
    language: string;
    save: string;
    download: string;
    uploadImage: string;
    capturePhoto: string;
    send: string;
  };
}

const EN: UiTranslations = {
  nav: {
    home: 'Home',
    aiTools: 'AI Tools',
    cropDoctor: 'Crop Doctor',
    cropAdvisor: 'Crop Advisor',
    weather: 'Weather',
    marketPrices: 'Market Prices',
    about: 'About',
    getStarted: 'Get Started',
    dashboard: 'Farmer Dashboard',
  },
  hero: {
    kicker: 'Built for Indian Kharif, Rabi & Zaid Seasons',
    heading: 'Empowering Indian Farmers with AI.',
    subtitle:
      'From identifying crop diseases to recommending the right crops, CropGPT brings intelligent farming assistance directly to your fingertips.',
    exploreTools: 'Explore AI Tools',
    getStarted: 'Get Started',
    trust1: 'AI-Powered Farming',
    trust2: 'Smart Crop Insights',
    trust3: 'Farmer-Friendly Technology',
  },
  landing: {
    sec1Kicker: '01. Intelligent Field Suite',
    sec1Title: 'Practical agronomy tools for every stage of the season',
    openWorkspace: 'Open Farmer Workspace',
    cropDoctorTitle: 'AI Crop Disease Doctor',
    cropDoctorDesc:
      'Upload or capture a leaf photo in the field. Identify fungal blights, rusts, viral curls, or nutrient deficiencies with visible symptoms and safe treatment dosages.',
    scanLeaf: 'Scan Leaf',
    cropAdvisorTitle: 'AI Crop Recommendation',
    cropAdvisorDesc:
      'Match your district climate, NPK levels, soil pH, and irrigation access to high-suitability Kharif, Rabi, and Zaid crops.',
    matchCrops: 'Match Crops',
    soilTitle: 'Smart Soil Analysis',
    soilDesc: 'Enter NPK & pH or upload your Soil Health Card for Urea, DAP, and MOP dosage plans.',
    irrigationTitle: 'Irrigation Assistant',
    irrigationDesc: 'Combine soil moisture with live rain forecasts and ET0 to time every pump cycle.',
    weatherTitle: 'Weather Intelligence',
    weatherDesc: 'District-level 7-day forecasts, wind spraying alerts, and field activity readiness.',
    marketTitle: 'Mandi & MSP Rates',
    marketDesc: 'Compare APMC modal prices against official 2025-26 GoI MSP rates and 6-month trends.',
    sec2Kicker: '02. Voice & Regional Language Support',
    sec2Title: 'Ask farming questions in your own language by voice or text',
    sec2Desc:
      'CropGPT supports English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Punjabi, Bengali, and Gujarati with voice input and spoken playback.',
    askAssistant: 'Ask CropGPT Assistant',
    browseKnowledge: 'Browse Knowledge Hub',
    sec3Kicker: '03. Complete Season Tracking & Community',
    sec3Title: 'From sowing calendar to harvest mandi sale — organized in one place',
    openCalendar: 'Open Farm Calendar & Expenses',
    aboutKicker: 'About CropGPT',
    aboutTitle: "Transparent, science-grounded AI built for India's diverse farms",
    aboutDesc:
      'CropGPT connects multimodal plant vision, soil nutrient science, live weather telemetry, and verified Government of India MSP benchmarks so every farmer can act with confidence.',
    createProfile: 'Create Farmer Profile',
  },
  sidebar: {
    dashboard: 'Farmer Dashboard',
    cropDoctor: 'AI Crop Doctor',
    cropAdvisor: 'Crop Advisor',
    soilAnalysis: 'Soil Analysis',
    irrigation: 'Irrigation Plan',
    weather: 'Weather Intel',
    chat: 'CropGPT Chat',
    market: 'Mandi & MSP',
    knowledge: 'Knowledge Hub',
    operations: 'Calendar & Ops',
    profile: 'Farmer Profile',
    workspace: 'Farmer Workspace',
  },
  dashboard: {
    namaste: 'Namaste',
    title: 'Farmer Intelligence Dashboard',
    setupProfile: 'Set Up Farmer Profile',
    editProfile: 'Edit Farm Profile',
    liveWeather: 'Live Weather',
    soilHealth: 'Soil Health Overview',
    cropHealth: 'Crop Health Status',
    quickAccess: 'Quick Access to AI & Agronomy Tools',
    regionalAlerts: 'Regional Agricultural & Pest Alerts',
    upcomingTasks: 'Upcoming Field Tasks & Saved AI Plans',
    viewForecast: 'View 7-Day Forecast',
    analyzeSoil: 'Analyze Soil Health',
    openCropDoctor: 'Open AI Crop Doctor',
  },
  common: {
    language: 'Language',
    save: 'Save Report',
    download: 'Download',
    uploadImage: 'Upload Image',
    capturePhoto: 'Capture Photo',
    send: 'Send',
  },
};

const HI: UiTranslations = {
  nav: {
    home: 'होम',
    aiTools: 'एआई टूल्स',
    cropDoctor: 'फसल डॉक्टर',
    cropAdvisor: 'फसल सलाह',
    weather: 'मौसम',
    marketPrices: 'मंडी भाव',
    about: 'हमारे बारे में',
    getStarted: 'शुरू करें',
    dashboard: 'किसान डैशबोर्ड',
  },
  hero: {
    kicker: 'भारतीय खरीफ, रबी और जायद फसलों के लिए निर्मित',
    heading: 'एआई से भारतीय किसानों का सशक्तिकरण।',
    subtitle:
      'फसल रोगों की पहचान से लेकर सही फसल की सिफारिश तक, CropGPT बुद्धिमान कृषि सहायता सीधे आपकी उंगलियों पर लाता है।',
    exploreTools: 'एआई टूल्स देखें',
    getStarted: 'शुरू करें',
    trust1: 'एआई-आधारित खेती',
    trust2: 'स्मार्ट फसल जानकारी',
    trust3: 'किसान-अनुकूल तकनीक',
  },
  landing: {
    sec1Kicker: '01. स्मार्ट कृषि सूट',
    sec1Title: 'खेती के हर चरण के लिए व्यावहारिक कृषि उपकरण',
    openWorkspace: 'किसान कार्यक्षेत्र खोलें',
    cropDoctorTitle: 'एआई फसल रोग डॉक्टर',
    cropDoctorDesc:
      'खेत से पत्ते की फोटो अपलोड करें। लक्षण, कारण, जैविक व रासायनिक उपचार और सुरक्षा सावधानियां तुरंत जानें।',
    scanLeaf: 'पत्ता स्कैन करें',
    cropAdvisorTitle: 'एआई फसल सिफारिश',
    cropAdvisorDesc:
      'अपनी मिट्टी के NPK, pH, जिले के मौसम और सिंचाई के अनुसार खरीफ, रबी व जायद की सर्वोत्तम फसलें चुनें।',
    matchCrops: 'फसल चुनें',
    soilTitle: 'स्मार्ट मिट्टी जांच',
    soilDesc: 'NPK व pH दर्ज करें या सॉइल हेल्थ कार्ड अपलोड कर यूरिया, डीएपी व पोटाश की मात्रा जानें।',
    irrigationTitle: 'सिंचाई सहायक',
    irrigationDesc: 'मिट्टी की नमी और 7-दिन के बारिश पूर्वानुमान के आधार पर सिंचाई का सही समय जानें।',
    weatherTitle: 'मौसम जानकारी',
    weatherDesc: 'जिले का 7-दिन का मौसम, हवा की गति, छिड़काव अलर्ट और खेती गतिविधियों की सलाह।',
    marketTitle: 'मंडी व एमएसपी भाव',
    marketDesc: 'APMC मंडी भाव की तुलना भारत सरकार के 2025-26 एमएसपी (MSP) से करें।',
    sec2Kicker: '02. आवाज और क्षेत्रीय भाषा सहायता',
    sec2Title: 'अपनी भाषा में बोलकर या लिखकर खेती के सवाल पूछें',
    sec2Desc:
      'CropGPT हिंदी, अंग्रेजी, तेलुगु, तमिल, कन्नड़, मलयालम, मराठी, पंजाबी, बंगाली और गुजराती में आवाज और टेक्स्ट सहायता देता है।',
    askAssistant: 'CropGPT सहायक से पूछें',
    browseKnowledge: 'ज्ञान केंद्र देखें',
    sec3Kicker: '03. संपूर्ण सीजन ट्रैकिंग और समुदाय',
    sec3Title: 'बुवाई कैलेंडर से मंडी बिक्री तक — सब कुछ एक जगह',
    openCalendar: 'कृषि कैलेंडर और खर्च खोलें',
    aboutKicker: 'CropGPT के बारे में',
    aboutTitle: 'भारत की विविध खेती के लिए पारदर्शी, विज्ञान-आधारित एआई',
    aboutDesc:
      'CropGPT पौधों की फोटो पहचान, मिट्टी विज्ञान, लाइव मौसम और सरकारी एमएसपी आंकड़ों को जोड़कर किसानों को सही निर्णय लेने में मदद करता है।',
    createProfile: 'किसान प्रोफाइल बनाएं',
  },
  sidebar: {
    dashboard: 'किसान डैशबोर्ड',
    cropDoctor: 'एआई फसल डॉक्टर',
    cropAdvisor: 'फसल सलाहकार',
    soilAnalysis: 'मिट्टी विश्लेषण',
    irrigation: 'सिंचाई योजना',
    weather: 'मौसम जानकारी',
    chat: 'CropGPT चैट',
    market: 'मंडी व एमएसपी',
    knowledge: 'कृषि ज्ञान केंद्र',
    operations: 'कैलेंडर व खर्च',
    profile: 'किसान प्रोफाइल',
    workspace: 'किसान कार्यक्षेत्र',
  },
  dashboard: {
    namaste: 'नमस्ते',
    title: 'किसान इंटेलिजेंस डैशबोर्ड',
    setupProfile: 'किसान प्रोफाइल सेट करें',
    editProfile: 'फार्म प्रोफाइल बदलें',
    liveWeather: 'लाइव मौसम',
    soilHealth: 'मिट्टी स्वास्थ्य सारांश',
    cropHealth: 'फसल स्वास्थ्य स्थिति',
    quickAccess: 'एआई और कृषि टूल्स तक त्वरित पहुंच',
    regionalAlerts: 'क्षेत्रीय कृषि और कीट चेतावनी',
    upcomingTasks: 'आगामी खेत कार्य और सहेजी गई योजनाएं',
    viewForecast: '7-दिन का पूर्वानुमान देखें',
    analyzeSoil: 'मिट्टी जांच करें',
    openCropDoctor: 'एआई फसल डॉक्टर खोलें',
  },
  common: {
    language: 'भाषा',
    save: 'रिपोर्ट सहेजें',
    download: 'डाउनलोड करें',
    uploadImage: 'फोटो अपलोड करें',
    capturePhoto: 'कैमरा से फोटो लें',
    send: 'भेजें',
  },
};

const TE: UiTranslations = {
  nav: {
    home: 'హోమ్',
    aiTools: 'AI టూల్స్',
    cropDoctor: 'పంట డాక్టర్',
    cropAdvisor: 'పంట సలహా',
    weather: 'వాతావరణం',
    marketPrices: 'మార్కెట్ ధరలు',
    about: 'మా గురించి',
    getStarted: 'ప్రారంభించండి',
    dashboard: 'రైతు డ్యాష్‌బోర్డ్',
  },
  hero: {
    kicker: 'భారతీయ ఖరీఫ్, రబీ & జైద్ పంటల కోసం రూపొందించబడింది',
    heading: 'AI తో భారతీయ రైతులకు సాధికారత.',
    subtitle:
      'పంట వ్యాధులను గుర్తించడం నుండి సరైన పంటలను సూచించడం వరకు, CropGPT మీ చేతివేళ్ల వద్దే స్మార్ట్ వ్యవసాయ సహాయాన్ని అందిస్తుంది.',
    exploreTools: 'AI టూల్స్ చూడండి',
    getStarted: 'ప్రారంభించండి',
    trust1: 'AI ఆధారిత వ్యవసాయం',
    trust2: 'స్మార్ట్ పంట సమాచారం',
    trust3: 'రైతు మిత్ర సాంకేతికత',
  },
  landing: {
    sec1Kicker: '01. స్మార్ట్ వ్యవసాయ సూట్',
    sec1Title: 'ప్రతి సీజన్ దశకు ఉపయోగపడే ఆధునిక వ్యవసాయ సాధనాలు',
    openWorkspace: 'రైతు వర్క్‌స్పేస్ తెరవండి',
    cropDoctorTitle: 'AI పంట వ్యాధి డాక్టర్',
    cropDoctorDesc:
      'పొలం నుండి ఆకు ఫోటో అప్‌లోడ్ చేయండి. లక్షణాలు, కారణాలు, సేంద్రీయ & రసాయన చికిత్స సూచనలు వెంటనే పొందండి.',
    scanLeaf: 'ఆకు స్కాన్',
    cropAdvisorTitle: 'AI పంట సిఫార్సు',
    cropAdvisorDesc:
      'మీ జిల్లా వాతావరణం, NPK స్థాయిలు, నేల pH మరియు నీటి వసతికి సరిపోయే పంటలను ఎంచుకోండి.',
    matchCrops: 'పంట ఎంచుకోండి',
    soilTitle: 'స్మార్ట్ నేల పరీక్ష',
    soilDesc: 'NPK, pH నమోదు చేసి యూరియా, DAP, MOP మోతాదు ప్రణాళిక పొందండి.',
    irrigationTitle: 'నీటిపారుదల సహాయకుడు',
    irrigationDesc: 'నేల తేమ మరియు 7-రోజుల వర్ష సూచనతో సరైన నీటి తడుల సమయం తెలుసుకోండి.',
    weatherTitle: 'వాతావరణ సమాచారం',
    weatherDesc: 'జిల్లా 7-రోజుల వాతావరణం, గాలి వేగం మరియు పిచికారీ హెచ్చరికలు.',
    marketTitle: 'మండీ & MSP ధరలు',
    marketDesc: 'APMC మండీ ధరలను 2025-26 ప్రభుత్వ MSP తో పోల్చి చూడండి.',
    sec2Kicker: '02. వాయిస్ & ప్రాంతీయ భాషా సహాయం',
    sec2Title: 'మీ స్వంత భాషలో మాట్లాడి లేదా టైప్ చేసి వ్యవసాయ ప్రశ్నలు అడగండి',
    sec2Desc:
      'CropGPT తెలుగు, హిందీ, ఇంగ్లీష్, తమిళం, కన్నడ, మలయాళం, మరాఠీ, పంజాబీ, బెంగాలీ మరియు గుజరాతీ భాషలకు మద్దతు ఇస్తుంది.',
    askAssistant: 'CropGPT సహాయకుడిని అడగండి',
    browseKnowledge: 'విజ్ఞాన కేంద్రం చూడండి',
    sec3Kicker: '03. పూర్తి సీజన్ ట్రాకింగ్ & సంఘం',
    sec3Title: 'విత్తన క్యాలెండర్ నుండి పంట అమ్మకం వరకు — అన్నీ ఒకే చోట',
    openCalendar: 'వ్యవసాయ క్యాలెండర్ & ఖర్చులు',
    aboutKicker: 'CropGPT గురించి',
    aboutTitle: 'భారత రైతుల కోసం శాస్త్రీయ మరియు పారదర్శక AI వేదిక',
    aboutDesc:
      'CropGPT ఆకు ఫోటో విశ్లేషణ, నేల పోషక విజ్ఞానం, లైవ్ వాతావరణం మరియు ప్రభుత్వ MSP సమాచారాన్ని ఒకే చోట అందిస్తుంది.',
    createProfile: 'రైతు ప్రొఫైల్ సృష్టించండి',
  },
  sidebar: {
    dashboard: 'రైతు డ్యాష్‌బోర్డ్',
    cropDoctor: 'AI పంట డాక్టర్',
    cropAdvisor: 'పంట సలహాదారు',
    soilAnalysis: 'నేల విశ్లేషణ',
    irrigation: 'నీటిపారుదల',
    weather: 'వాతావరణం',
    chat: 'CropGPT చాట్',
    market: 'మండీ & MSP',
    knowledge: 'విజ్ఞాన కేంద్రం',
    operations: 'క్యాలెండర్ & ఖర్చులు',
    profile: 'రైతు ప్రొఫైల్',
    workspace: 'రైతు వర్క్‌స్పేస్',
  },
  dashboard: {
    namaste: 'నమస్కారం',
    title: 'రైతు ఇంటెలిజెన్స్ డ్యాష్‌బోర్డ్',
    setupProfile: 'రైతు ప్రొఫైల్ సెట్ చేయండి',
    editProfile: 'పొలం ప్రొఫైల్ మార్చండి',
    liveWeather: 'ప్రస్తుత వాతావరణం',
    soilHealth: 'నేల ఆరోగ్య వివరాలు',
    cropHealth: 'పంట ఆరోగ్య స్థితి',
    quickAccess: 'AI & వ్యవసాయ టూల్స్',
    regionalAlerts: 'ప్రాంతీయ వ్యవసాయ & చీడపీడల హెచ్చరికలు',
    upcomingTasks: 'రాబోయే పొలం పనులు & సేవ్ చేసిన ప్లాన్లు',
    viewForecast: '7-రోజుల సూచన చూడండి',
    analyzeSoil: 'నేల పరీక్ష చేయండి',
    openCropDoctor: 'AI పంట డాక్టర్ తెరవండి',
  },
  common: {
    language: 'భాష',
    save: 'రిపోర్ట్ సేవ్ చేయండి',
    download: 'డౌన్‌లోడ్',
    uploadImage: 'ఫోటో అప్‌లోడ్',
    capturePhoto: 'ఫోటో తీయండి',
    send: 'పంపండి',
  },
};

const TA: UiTranslations = {
  nav: {
    home: 'முகப்பு',
    aiTools: 'AI கருவிகள்',
    cropDoctor: 'பயிர் மருத்துவர்',
    cropAdvisor: 'பயிர் ஆலோசனை',
    weather: 'வானிலை',
    marketPrices: 'சந்தை விலை',
    about: 'பற்றி',
    getStarted: 'தொடங்கவும்',
    dashboard: 'விவசாயி முகப்பு',
  },
  hero: {
    kicker: 'இந்திய கரீப், ரபி மற்றும் சையத் பருவங்களுக்காக உருவாக்கப்பட்டது',
    heading: 'AI மூலம் இந்திய விவசாயிகளை மேம்படுத்துதல்.',
    subtitle:
      'பயிர் நோய்களைக் கண்டறிவது முதல் சரியான பயிர்களைப் பரிந்துரைப்பது வரை, CropGPT அறிவார்ந்த வேளாண் உதவியை உங்கள் கைகளில் வழங்குகிறது.',
    exploreTools: 'AI கருவிகளைப் பார்க்க',
    getStarted: 'தொடங்கவும்',
    trust1: 'AI வேளாண் தொழில்நுட்பம்',
    trust2: 'துல்லிய பயிர் தகவல்',
    trust3: 'விவசாயி நட்பு தளம்',
  },
  landing: {
    sec1Kicker: '01. அறிவார்ந்த வேளாண் தொகுப்பு',
    sec1Title: 'விவசாயத்தின் ஒவ்வொரு நிலைக்கும் பயனுள்ள கருவிகள்',
    openWorkspace: 'பணியிடத்தைத் திறக்கவும்',
    cropDoctorTitle: 'AI பயிர் நோய் மருத்துவர்',
    cropDoctorDesc:
      'வயலில் இருந்து இலைப் படத்தைப் பதிவேற்றவும். அறிகுறிகள், காரணங்கள் மற்றும் பாதுகாப்பான சிகிச்சை வழிகாட்டுதலைப் பெறுங்கள்.',
    scanLeaf: 'இலை சோதனை',
    cropAdvisorTitle: 'AI பயிர் பரிந்துரை',
    cropAdvisorDesc:
      'மாவட்ட வானிலை, NPK அளவுகள், மண் pH மற்றும் நீர்ப்பாசன வசதிக்கு ஏற்ப சிறந்த பயிர்களைத் தேர்ந்தெடுக்கவும்.',
    matchCrops: 'பயிர் தேர்வு',
    soilTitle: 'மண் வள ஆய்வு',
    soilDesc: 'NPK & pH மதிப்புகளை உள்ளிட்டு யூரியா, டிஏபி, பொட்டாஷ் அளவுகளைப் பெறுங்கள்.',
    irrigationTitle: 'நீர்ப்பாசன உதவியாளர்',
    irrigationDesc: 'மண் ஈரப்பதம் மற்றும் மழை முன்னறிவிப்பை இணைத்து நீர்ப்பாய்ச்சல் நேரத்தை திட்டமிடுங்கள்.',
    weatherTitle: 'வானிலை நுண்ணறிவு',
    weatherDesc: 'மாவட்ட வாரியான 7-நாள் வானிலை, காற்றின் வேகம் மற்றும் தெளிப்பு எச்சரிக்கைகள்.',
    marketTitle: 'மண்டி & MSP விலைகள்',
    marketDesc: 'APMC சந்தை விலைகளை 2025-26 அரசின் MSP உடன் ஒப்பிட்டுப் பாருங்கள்.',
    sec2Kicker: '02. குரல் மற்றும் மாநில மொழி ஆதரவு',
    sec2Title: 'உங்கள் சொந்த மொழியில் பேசி அல்லது எழுதி வேளாண் கேள்விகளைக் கேளுங்கள்',
    sec2Desc:
      'CropGPT தமிழ், ஆங்கிலம், இந்தி, தெலுங்கு, கன்னடம், மலையாளம், மராத்தி, பஞ்சாபி, வங்காளி, குஜராத்தி ஆகிய 10 மொழிகளை ஆதரிக்கிறது.',
    askAssistant: 'CropGPT உதவியாளரிடம் கேளுங்கள்',
    browseKnowledge: 'அறிவு மையத்தைப் பார்க்க',
    sec3Kicker: '03. முழு பருவ கண்காணிப்பு & சமூகம்',
    sec3Title: 'விதைப்பு நாட்காட்டி முதல் அறுவடை விற்பனை வரை — அனைத்தும் ஒரே இடத்தில்',
    openCalendar: 'வேளாண் நாட்காட்டி & செலவுகள்',
    aboutKicker: 'CropGPT பற்றி',
    aboutTitle: 'இந்தியாவின் பல்வேறு பண்ணைகளுக்கான அறிவியல் சார்ந்த வெளிப்படையான AI',
    aboutDesc:
      'பயிர் படம், மண் வளம், நேரலை வானிலை மற்றும் அரசு MSP தகவல்களை ஒருங்கிணைத்து விவசாயிகளுக்குத் துல்லிய வழிகாட்டுதல் வழங்குகிறது.',
    createProfile: 'விவசாயி சுயவிவரம் உருவாக்கு',
  },
  sidebar: {
    dashboard: 'விவசாயி முகப்பு',
    cropDoctor: 'AI பயிர் மருத்துவர்',
    cropAdvisor: 'பயிர் ஆலோசகர்',
    soilAnalysis: 'மண் ஆய்வு',
    irrigation: 'நீர்ப்பாசன திட்டம்',
    weather: 'வானிலை தகவல்',
    chat: 'CropGPT உரையாடல்',
    market: 'மண்டி & MSP',
    knowledge: 'அறிவு மையம்',
    operations: 'நாட்காட்டி & செலவுகள்',
    profile: 'சுயவிவரம்',
    workspace: 'விவசாயி பணியிடம்',
  },
  dashboard: {
    namaste: 'வணக்கம்',
    title: 'விவசாயி நுண்ணறிவு முகப்பு',
    setupProfile: 'சுயவிவரத்தை அமைக்கவும்',
    editProfile: 'பண்ணை விவரத்தை மாற்று',
    liveWeather: 'நேரலை வானிலை',
    soilHealth: 'மண் வள சுருக்கம்',
    cropHealth: 'பயிர் நல நிலை',
    quickAccess: 'AI & வேளாண் கருவிகள்',
    regionalAlerts: 'மண்டல வேளாண் & பூச்சி எச்சரிக்கைகள்',
    upcomingTasks: 'வரவிருக்கும் வயல் பணிகள்',
    viewForecast: '7-நாள் வானிலை பார்க்க',
    analyzeSoil: 'மண் சோதனை செய்',
    openCropDoctor: 'பயிர் மருத்துவரைத் திற',
  },
  common: {
    language: 'மொழி',
    save: 'சேமி',
    download: 'பதிவிறக்கு',
    uploadImage: 'படம் பதிவேற்று',
    capturePhoto: 'படம் எடு',
    send: 'அனுப்பு',
  },
};

const KN: UiTranslations = {
  ...EN,
  nav: {
    home: 'ಮುಖಪುಟ',
    aiTools: 'AI ಸಾಧನಗಳು',
    cropDoctor: 'ಬೆಳೆ ವೈದ್ಯ',
    cropAdvisor: 'ಬೆಳೆ ಸಲಹೆ',
    weather: 'ಹವಾಮಾನ',
    marketPrices: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ',
    about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    dashboard: 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  },
  hero: {
    ...EN.hero,
    kicker: 'ಭಾರತೀಯ ಮುಂಗಾರು, ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ ಬೆಳೆಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
    heading: 'AI ಮೂಲಕ ಭಾರತೀಯ ರೈತರ ಸಬಲೀಕರಣ.',
    subtitle:
      'ಬೆಳೆ ರೋಗಗಳನ್ನು ಗುರುತಿಸುವುದರಿಂದ ಹಿಡಿದು ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡುವವರೆಗೆ, CropGPT ಬುದ್ಧಿವಂತ ಕೃಷಿ ಸಹಾಯವನ್ನು ನಿಮ್ಮ ಬೆರಳ ತುದಿಗೆ ತರುತ್ತದೆ.',
    exploreTools: 'AI ಸಾಧನಗಳನ್ನು ನೋಡಿ',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    cropDoctor: 'AI ಬೆಳೆ ವೈದ್ಯ',
    cropAdvisor: 'ಬೆಳೆ ಸಲಹೆಗಾರ',
    soilAnalysis: 'ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ',
    irrigation: 'ನೀರಾವರಿ ಯೋಜನೆ',
    weather: 'ಹವಾಮಾನ ಮಾಹಿತಿ',
    chat: 'CropGPT ಚಾಟ್',
    market: 'ಮಂಡಿ & MSP',
    knowledge: 'ಕೃಷಿ ಜ್ಞಾನ ಕೇಂದ್ರ',
    operations: 'ಕ್ಯಾಲೆಂಡರ್ & ವೆಚ್ಚ',
    profile: 'ರೈತ ಪ್ರೊಫೈಲ್',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'ನಮಸ್ಕಾರ',
    title: 'ರೈತ ಇಂಟೆಲಿಜೆನ್ಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    liveWeather: 'ಪ್ರಸ್ತುತ ಹವಾಮಾನ',
    soilHealth: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ',
    cropHealth: 'ಬೆಳೆ ಆರೋಗ್ಯ ಸ್ಥಿತಿ',
  },
  common: {
    language: 'ಭಾಷೆ',
    save: 'ವರದಿ ಉಳಿಸಿ',
    download: 'ಡೌನ್‌ಲೋಡ್',
    uploadImage: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
    capturePhoto: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
    send: 'ಕಳುಹಿಸಿ',
  },
};

const ML: UiTranslations = {
  ...EN,
  nav: {
    home: 'ഹോം',
    aiTools: 'AI ടൂളുകൾ',
    cropDoctor: 'വിള ഡോക്ടർ',
    cropAdvisor: 'വിള നിർദ്ദേശം',
    weather: 'കാലാവസ്ഥ',
    marketPrices: 'വിപണി വില',
    about: 'കുറിച്ച്',
    getStarted: 'ആരംഭിക്കുക',
    dashboard: 'കർഷക ഡാഷ്‌ബോർഡ്',
  },
  hero: {
    ...EN.hero,
    kicker: 'ഇന്ത്യൻ കാർഷിക സീസണുകൾക്കായി രൂപകൽപ്പന ചെയ്തത്',
    heading: 'AI ഉപയോഗിച്ച് ഇന്ത്യൻ കർഷകരെ ശാക്തീകരിക്കുന്നു.',
    subtitle:
      'വിള രോഗങ്ങൾ തിരിച്ചറിയുന്നത് മുതൽ അനുയോജ്യമായ വിളകൾ നിർദ്ദേശിക്കുന്നത് വരെ, CropGPT സ്മാർട്ട് കൃഷി സഹായം നിങ്ങളുടെ വിരൽത്തുമ്പിൽ എത്തിക്കുന്നു.',
    exploreTools: 'AI ടൂളുകൾ കാണുക',
    getStarted: 'ആരംഭിക്കുക',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'കർഷക ഡാഷ്‌ബോർഡ്',
    cropDoctor: 'AI വിള ഡോക്ടർ',
    cropAdvisor: 'വിള ഉപദേഷ്ടാവ്',
    soilAnalysis: 'മണ്ണ് പരിശോധന',
    irrigation: 'ജലസേചന പ്ലാൻ',
    weather: 'കാലാവസ്ഥ',
    chat: 'CropGPT ചാറ്റ്',
    market: 'മണ്ഡി & MSP',
    knowledge: 'വിജ്ഞാന കേന്ദ്രം',
    operations: 'കലണ്ടറും ചെലവും',
    profile: 'കർഷക പ്രൊഫൈൽ',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'നമസ്കാരം',
    title: 'കർഷക ഇന്റലിജൻസ് ഡാഷ്‌ബോർഡ്',
  },
  common: {
    language: 'ഭാഷ',
    save: 'സേവ് ചെയ്യുക',
    download: 'ഡൗൺലോഡ്',
    uploadImage: 'ചിത്രം അപ്‌ലോഡ്',
    capturePhoto: 'ഫോട്ടോ എടുക്കുക',
    send: 'അയയ്ക്കുക',
  },
};

const MR: UiTranslations = {
  ...EN,
  nav: {
    home: 'मुख्यपृष्ठ',
    aiTools: 'AI साधने',
    cropDoctor: 'पीक डॉक्टर',
    cropAdvisor: 'पीक सल्ला',
    weather: 'हवामान',
    marketPrices: 'बाजारभाव',
    about: 'आमच्याबद्दल',
    getStarted: 'सुरू करा',
    dashboard: 'शेतकरी डॅशबोर्ड',
  },
  hero: {
    ...EN.hero,
    kicker: 'भारतीय खरीप, रब्बी आणि उन्हाळी हंगामासाठी तयार',
    heading: 'AI च्या सहाय्याने भारतीय शेतकऱ्यांचे सक्षमीकरण.',
    subtitle:
      'पिकांच्या रोगांची ओळख पटवण्यापासून ते योग्य पिकांची शिफारस करण्यापर्यंत, CropGPT स्मार्ट शेती मदत थेट तुमच्या हातात आणते.',
    exploreTools: 'AI साधने पहा',
    getStarted: 'सुरू करा',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'शेतकरी डॅशबोर्ड',
    cropDoctor: 'AI पीक डॉक्टर',
    cropAdvisor: 'पीक सल्लागार',
    soilAnalysis: 'माती परीक्षण',
    irrigation: 'सिंचन नियोजन',
    weather: 'हवामान अंदाज',
    chat: 'CropGPT चॅट',
    market: 'मंडी व MSP',
    knowledge: 'कृषी ज्ञान केंद्र',
    operations: 'कॅलेंडर व खर्च',
    profile: 'शेतकरी प्रोफाइल',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'नमस्कार',
    title: 'शेतकरी इंटेलिजन्स डॅशबोर्ड',
  },
  common: {
    language: 'भाषा',
    save: 'अहवाल जतन करा',
    download: 'डाउनलोड',
    uploadImage: 'फोटो अपलोड करा',
    capturePhoto: 'फोटो काढा',
    send: 'पाठवा',
  },
};

const PA: UiTranslations = {
  ...EN,
  nav: {
    home: 'ਮੁੱਖ ਪੰਨਾ',
    aiTools: 'AI ਟੂਲ',
    cropDoctor: 'ਫਸਲ ਡਾਕਟਰ',
    cropAdvisor: 'ਫਸਲ ਸਲਾਹ',
    weather: 'ਮੌਸਮ',
    marketPrices: 'ਮੰਡੀ ਭਾਅ',
    about: 'ਸਾਡੇ ਬਾਰੇ',
    getStarted: 'ਸ਼ੁਰੂ ਕਰੋ',
    dashboard: 'ਕਿਸਾਨ ਡੈਸ਼ਬੋਰਡ',
  },
  hero: {
    ...EN.hero,
    kicker: 'ਭਾਰਤੀ ਸਾਉਣੀ, ਹਾੜ੍ਹੀ ਅਤੇ ਜ਼ਾਇਦ ਸੀਜ਼ਨਾਂ ਲਈ ਤਿਆਰ',
    heading: 'AI ਨਾਲ ਭਾਰਤੀ ਕਿਸਾਨਾਂ ਦਾ ਸਸ਼ਕਤੀਕਰਨ।',
    subtitle:
      'ਫਸਲਾਂ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਦੀ ਪਛਾਣ ਤੋਂ ਲੈ ਕੇ ਸਹੀ ਫਸਲ ਦੀ ਸਿਫਾਰਸ਼ ਤੱਕ, CropGPT ਸਮਾਰਟ ਖੇਤੀ ਸਹਾਇਤਾ ਸਿੱਧੀ ਤੁਹਾਡੇ ਹੱਥਾਂ ਵਿੱਚ ਲਿਆਉਂਦਾ ਹੈ।',
    exploreTools: 'AI ਟੂਲ ਦੇਖੋ',
    getStarted: 'ਸ਼ੁਰੂ ਕਰੋ',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'ਕਿਸਾਨ ਡੈਸ਼ਬੋਰਡ',
    cropDoctor: 'AI ਫਸਲ ਡਾਕਟਰ',
    cropAdvisor: 'ਫਸਲ ਸਲਾਹਕਾਰ',
    soilAnalysis: 'ਮਿੱਟੀ ਪਰਖ',
    irrigation: 'ਸਿੰਚਾਈ ਯੋਜਨਾ',
    weather: 'ਮੌਸਮ ਜਾਣਕਾਰੀ',
    chat: 'CropGPT ਚੈਟ',
    market: 'ਮੰਡੀ ਤੇ MSP',
    knowledge: 'ਖੇਤੀ ਗਿਆਨ ਕੇਂਦਰ',
    operations: 'ਕੈਲੰਡਰ ਤੇ ਖਰਚੇ',
    profile: 'ਕਿਸਾਨ ਪ੍ਰੋਫਾਈਲ',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',
    title: 'ਕਿਸਾਨ ਇੰਟੈਲੀਜੈਂਸ ਡੈਸ਼ਬੋਰਡ',
  },
  common: {
    language: 'ਭਾਸ਼ਾ',
    save: 'ਰਿਪੋਰਟ ਸੇਵ ਕਰੋ',
    download: 'ਡਾਊਨਲੋਡ',
    uploadImage: 'ਫੋਟੋ ਅੱਪਲੋਡ',
    capturePhoto: 'ਫੋਟੋ ਖਿੱਚੋ',
    send: 'ਭੇਜੋ',
  },
};

const BN: UiTranslations = {
  ...EN,
  nav: {
    home: 'হোম',
    aiTools: 'AI টুলস',
    cropDoctor: 'ফসল ডাক্তার',
    cropAdvisor: 'ফসল পরামর্শ',
    weather: 'আবহাওয়া',
    marketPrices: 'বাজার দর',
    about: 'সম্পর্কে',
    getStarted: 'শুরু করুন',
    dashboard: 'কৃষক ড্যাশবোর্ড',
  },
  hero: {
    ...EN.hero,
    kicker: 'ভারতের খরিফ, রবি ও জায়েদ মৌসুমের জন্য নির্মিত',
    heading: 'AI-এর মাধ্যমে ভারতীয় কৃষকদের ক্ষমতায়ন।',
    subtitle:
      'ফসলের রোগ শনাক্তকরণ থেকে সঠিক ফসলের পরামর্শ পর্যন্ত, CropGPT স্মার্ট কৃষি সহায়তা সরাসরি আপনার হাতের মুঠোয় এনে দেয়।',
    exploreTools: 'AI টুলস দেখুন',
    getStarted: 'শুরু করুন',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'কৃষক ড্যাশবোর্ড',
    cropDoctor: 'AI ফসল ডাক্তার',
    cropAdvisor: 'ফসল উপদেষ্টা',
    soilAnalysis: 'মাটি পরীক্ষা',
    irrigation: 'সেচ পরিকল্পনা',
    weather: 'আবহাওয়া তথ্য',
    chat: 'CropGPT চ্যাট',
    market: 'মান্ডি ও MSP',
    knowledge: 'কৃষি জ্ঞান কেন্দ্র',
    operations: 'ক্যালেন্ডার ও খরচ',
    profile: 'কৃষক প্রোফাইল',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'নমস্কার',
    title: 'কৃষক ইন্টেলিজেন্স ড্যাশবোর্ড',
  },
  common: {
    language: 'ভাষা',
    save: 'সংরক্ষণ করুন',
    download: 'ডাউনলোড',
    uploadImage: 'ছবি আপলোড',
    capturePhoto: 'ছবি তুলুন',
    send: 'পাঠান',
  },
};

const GU: UiTranslations = {
  ...EN,
  nav: {
    home: 'હોમ',
    aiTools: 'AI ટૂલ્સ',
    cropDoctor: 'પાક ડૉક્ટર',
    cropAdvisor: 'પાક સલાહ',
    weather: 'હવામાન',
    marketPrices: 'બજાર ભાવ',
    about: 'વિશે',
    getStarted: 'શરૂ કરો',
    dashboard: 'ખેડૂત ડેશબોર્ડ',
  },
  hero: {
    ...EN.hero,
    kicker: 'ભારતીય ખરીફ, રવિ અને જાયદ સીઝન માટે બનાવેલ',
    heading: 'AI દ્વારા ભારતીય ખેડૂતોનું સશક્તિકરણ.',
    subtitle:
      'પાકના રોગોની ઓળખથી લઈને યોગ્ય પાકની ભલામણ સુધી, CropGPT સ્માર્ટ ખેતી સહાય સીધી તમારી આંગળીના ટેરવે લાવે છે.',
    exploreTools: 'AI ટૂલ્સ જુઓ',
    getStarted: 'શરૂ કરો',
  },
  sidebar: {
    ...EN.sidebar,
    dashboard: 'ખેડૂત ડેશબોર્ડ',
    cropDoctor: 'AI પાક ડૉક્ટર',
    cropAdvisor: 'પાક સલાહકાર',
    soilAnalysis: 'માટી પરીક્ષણ',
    irrigation: 'પિયત આયોજન',
    weather: 'હવામાન માહિતી',
    chat: 'CropGPT ચેટ',
    market: 'મંડી અને MSP',
    knowledge: 'કૃષિ જ્ઞાન કેન્દ્ર',
    operations: 'કેલેન્ડર અને ખર્ચ',
    profile: 'ખેડૂત પ્રોફાઇલ',
  },
  dashboard: {
    ...EN.dashboard,
    namaste: 'નમસ્તે',
    title: 'ખેડૂત ઇન્ટેલિજન્સ ડેશબોર્ડ',
  },
  common: {
    language: 'ભાષા',
    save: 'રિપોર્ટ સાચવો',
    download: 'ડાઉનલોડ',
    uploadImage: 'ફોટો અપલોડ',
    capturePhoto: 'ફોટો પાડો',
    send: 'મોકલો',
  },
};

const DICTIONARY: Record<SupportedLanguage, UiTranslations> = {
  English: EN,
  Hindi: HI,
  Telugu: TE,
  Tamil: TA,
  Kannada: KN,
  Malayalam: ML,
  Marathi: MR,
  Punjabi: PA,
  Bengali: BN,
  Gujarati: GU,
};

export function getTranslations(lang: SupportedLanguage): UiTranslations {
  return DICTIONARY[lang] ?? EN;
}
