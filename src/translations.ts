import { useApp } from '@/context/AppContext';

export const translations: Record<string, Record<string, string>> = {
  English: {
    // ─── Common & Positioning ──────────────────────────────────────
    'common.positioningNote': 'The official portal provides the tax services. TaxSathi helps you understand, prepare and navigate your tax journey.',
    'common.whatTaxSathiAddsLink': 'What TaxSathi Adds →',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.next': 'Next',
    'common.back': 'Back',
    'common.close': 'Close',
    'common.continue': 'Continue',
    'common.review': 'Review',
    'common.search': 'Search',
    'common.loading': 'Loading...',
    'common.actionRequired': 'Action Required',
    'common.reconciled': 'Reconciled',
    'common.pending': 'Pending',
    'common.complete': 'Complete',
    'common.missing': 'Missing',
    'common.ready': 'Ready',

    // ─── Navigation ────────────────────────────────────────────────
    'navigation.overview': 'Overview',
    'navigation.services': 'Services Hub',
    'navigation.taxJourney': 'My Tax Journey',
    'navigation.taxCalculator': 'Tax Calculator',
    'navigation.documents': 'Documents',
    'navigation.findMyItr': 'Find My ITR',
    'navigation.aisForm26as': 'AIS & Form 26AS',
    'navigation.askTaxSaathi': 'Ask TaxSaathi',
    'navigation.taxGlossary': 'Tax Glossary',
    'navigation.taxCalendar': 'Tax Calendar',
    'navigation.settings': 'Settings',
    'navigation.verifyPan': 'Verify Your PAN',
    'navigation.linkAadhaar': 'Link Aadhaar',
    'navigation.instantEpan': 'Instant e-PAN',
    'navigation.knowTan': 'Know Your TAN Details',
    'navigation.epayTax': 'e-Pay Tax',
    'navigation.schemaValidator': 'ITR Schema Validator',
    'navigation.eProceedings': 'e-Proceedings Notice Center',
    'navigation.rectification': 'Rectification (Sec 154)',
    'navigation.exploreTools': 'Explore tools',
    'navigation.workspace': 'Workspace',
    'navigation.more': 'More',
    'navigation.signOut': 'Log out',
    'navigation.accountSettings': 'Account settings',
    'navigation.privacyTitle': 'Your data stays private',
    'navigation.privacyDesc': 'We use bank-grade security for your tax information.',
    'navigation.online': 'Online',
    'navigation.offline': "You're offline — core tools still work.",

    // ─── Landing Page ──────────────────────────────────────────────
    'landing.heroTitlePart1': 'Understand, prepare & navigate',
    'landing.heroTitlePart2': 'your tax journey.',
    'landing.heroDesc': 'The official portal provides the tax services. TaxSathi helps you understand, prepare and navigate your taxes with proactive guidance and personalized insights.',
    'landing.startJourney': 'Start my tax journey',
    'landing.exploreTaxTools': 'Explore tax tools',
    'landing.badgeAY': 'TaxSathi AY 2026–27 Ready',
    'landing.featuresTitle': 'A calmer way to handle tax season.',
    'landing.featuresDesc': 'From your first question to your final review, TaxSathi keeps every detail clear and in one friendly workspace.',
    'landing.toolsTitle': 'Filing tools built for simplicity.',
    'landing.toolsDesc': 'Use our custom tax tools to simplify your filing decisions, calculate estimates, and track your tax status.',
    'landing.resourcesTitle': 'Expand your tax knowledge.',
    'landing.resourcesDesc': 'Learn the fundamentals of income tax, get answers from our AI assistant, and keep track of important deadlines.',
    'landing.howItWorksTitle': 'How it works',
    'landing.howItWorksDesc': 'Simple by design',
    'landing.howStep1': 'Tell us about yourself',
    'landing.howStep1Desc': 'Build a clear profile in under two minutes.',
    'landing.howStep2': 'Understand your tax situation',
    'landing.howStep2Desc': 'See likely forms, regimes and deductions.',
    'landing.howStep3': 'Prepare your documents',
    'landing.howStep3Desc': 'Get a personal checklist that makes sense.',
    'landing.howStep4': 'Get ready to file',
    'landing.howStep4Desc': 'Review everything before taking the next step.',
    'landing.ctaTitle': 'Ready to make tax season simpler?',
    'landing.ctaDesc': 'Start with your profile and let TaxSaathi guide you from there.',

    // Flat Key Aliases for Landing & Navigation
    overview: 'Overview',
    services: 'Services Hub',
    caComplianceDirectory: 'CA & Business Compliance Directory',
    taxJourney: 'My Tax Journey',
    taxCalculator: 'Tax Calculator',
    documents: 'Documents',
    findMyItr: 'Find My ITR',
    aisForm26as: 'AIS & Form 26AS',
    errorDecoder: 'Error Decoder',
    askTaxSaathi: 'Ask TaxSaathi',
    taxGlossary: 'Tax Glossary',
    taxCalendar: 'Tax Calendar',
    settings: 'Settings',
    exploreTools: 'Explore tools',
    workspace: 'Workspace',
    more: 'More',
    ctaTitle: 'Ready to make tax season simpler?',
    ctaDesc: 'Start with your profile and let TaxSaathi guide you from there.',
    startJourney: 'Start my tax journey',
    howItWorksTitle: 'How it works',
    howItWorksDesc: 'Simple by design',
    howStep1: 'Tell us about yourself',
    howStep1Desc: 'Build a clear profile in under two minutes.',
    howStep2: 'Understand your tax situation',
    howStep2Desc: 'See likely forms, regimes and deductions.',
    howStep3: 'Prepare your documents',
    howStep3Desc: 'Get a personal checklist that makes sense.',
    howStep4: 'Get ready to file',
    howStep4Desc: 'Review everything before taking the next step.',
    featuresTitle: 'A calmer way to handle tax season.',
    featuresDesc: 'From your first question to your final review, TaxSathi keeps every detail clear and in one friendly workspace.',
    toolsTitle: 'Filing tools built for simplicity.',
    toolsDesc: 'Use our custom tax tools to simplify your filing decisions, calculate estimates, and track your tax status.',
    resourcesTitle: 'Expand your tax knowledge.',
    resourcesDesc: 'Learn the fundamentals of income tax, get answers from our AI assistant, and keep track of important deadlines.',
    taxReadiness: 'Your filing readiness',
    dashboardDesc: 'Here is your personal tax readiness status and next best steps.',
    quickActions: 'Quick actions',
    recentActivity: 'Recent activity',
    continueJourney: 'Continue journey',

    // ─── Dashboard ─────────────────────────────────────────────────
    'dashboard.welcomeBack': 'Welcome back, {name}',
    'dashboard.dashboardDesc': 'Here is your personal tax readiness status and next best steps.',
    'dashboard.taxReadiness': 'Your filing readiness',
    'dashboard.makingProgress': 'You are making steady progress.',
    'dashboard.completed': 'completed',
    'dashboard.stepsToGo': 'steps to go',
    'dashboard.profileComplete': 'Profile complete',
    'dashboard.itrRecommendReady': 'ITR recommendation ready',
    'dashboard.regimeViewed': 'Tax comparison viewed',
    'dashboard.uploadAis': 'Upload AIS',
    'dashboard.taxProfile': 'Taxpayer Profile',
    'dashboard.taxpayerType': 'Employment',
    'dashboard.docsReady': 'Documents Ready',
    'dashboard.editProfile': 'Edit profile',
    'dashboard.aisNotReviewed': 'Potential AIS Mismatch Detected',
    'dashboard.aisNotReviewedDesc': 'AIS reports ₹38,500 bank interest vs TaxSathi record of ₹35,500 (Potential mismatch of ₹3,000).',
    'dashboard.reviewAisBtn': 'Review & Reconcile Mismatch',
    'dashboard.quickActions': 'Quick actions',
    'dashboard.recentActivity': 'Recent activity',
    'dashboard.taxableSalary': 'Taxable Salary',
    'dashboard.reportedInterest': 'Reported Interest',
    'dashboard.otherIncome': 'Other Income',
    'dashboard.estimatedTax': 'Estimated Tax',
    'dashboard.discoverAddsTitle': 'Discover What TaxSathi Adds',
    'dashboard.discoverAddsDesc': 'Explore our full capability matrix of proactive guidance, error decoding, and readiness tools layered around official portal services.',
    'dashboard.exploreMatrixBtn': 'Explore Capability Matrix',

    // ─── Features Registry & Simulated Feature ─────────────────────
    'features.taxReadinessJourney.title': 'Complete Tax Readiness Journey',
    'features.taxReadinessJourney.description': 'A guided step-by-step workflow from profile setup to filing readiness.',
    'features.taxReadinessJourney.longDescription': 'TaxSathi brings important preparation steps together into one guided journey: Profile → ITR Selection → Tax Estimate → Documents → Review.',
    
    'features.taxErrorDecoder.title': 'Tax Error Decoder',
    'features.taxErrorDecoder.description': 'Understand difficult tax portal messages and review guided next steps.',
    'features.taxErrorDecoder.longDescription': 'When an Income Tax portal message is difficult to understand, TaxSathi can explain the likely meaning and suggest what to check next.',
    
    'features.deductionDiscovery.title': 'Proactive Deduction Discovery',
    'features.deductionDiscovery.description': 'Find deductions you may be missing through simple guided questions.',
    'features.deductionDiscovery.longDescription': 'TaxSathi asks simple questions and highlights deductions or exemptions you may need to review.',
    
    'features.taxTrendAnalysis.title': 'Personal Tax Trend Analysis',
    'features.taxTrendAnalysis.description': 'See how your tax situation is changing year over year.',
    'features.taxTrendAnalysis.longDescription': 'See what is changing in your tax situation — income growth, deduction changes, estimated tax movement.',
    
    'features.taxAssistant.title': 'Tax Assistant',
    'features.taxAssistant.description': 'Ask tax questions in plain language and get informational guidance.',
    'features.taxAssistant.longDescription': 'Ask TaxSathi questions in plain language for instant informational guidance.',
    
    'features.documentReadiness.title': 'Pre-Filing Document Readiness',
    'features.documentReadiness.description': 'Know exactly which documents to collect before you start filing.',
    'features.documentReadiness.longDescription': 'TaxSathi helps you identify documents and preparation tasks before you start filing.',
    
    'features.lowDataExperience.title': 'Low-Data Experience',
    'features.lowDataExperience.description': 'Core tools remain useful even on weak or temporarily unavailable connections.',
    'features.lowDataExperience.longDescription': 'TaxSathi is designed so supported core tools remain useful when the connection is weak.',
    
    'features.unifiedWorkspace.title': 'Unified Tax Workspace',
    'features.unifiedWorkspace.description': 'All preparation tools, guidance, and insights in one connected place.',
    'features.unifiedWorkspace.longDescription': 'TaxSathi brings preparation tools, guidance, and insights together so you do not have to jump between multiple places.',
    
    // ─── SIMULATED NEW FEATURE TRANSLATION ───────────────────────────
    'features.taxHealthScore.title': 'Tax Health Score & Compliance Monitor',
    'features.taxHealthScore.description': 'Real-time assessment of your tax readiness, document completeness, and reconciliation status.',
    'features.taxHealthScore.longDescription': 'Monitors pre-filing health across 5 key dimensions: AIS reconciliation, document availability, regime optimization, deduction accuracy, and deadline readiness.',
    'features.taxHealthScore.cta': 'View Health Score Analysis',

    // ─── Documents ─────────────────────────────────────────────────
    'documents.form16Title': 'Form 16 (Part A & B)',
    'documents.form16Desc': 'Salary tax deduction certificate issued by your employer.',
    'documents.form26asTitle': 'Form 26AS (Tax Credit Statement)',
    'documents.form26asDesc': 'Official statement of tax deducted at source by deductors.',
    'documents.aisTitle': 'Annual Information Statement (AIS)',
    'documents.aisDesc': 'Comprehensive record of interest, dividends, and securities transactions.',
    'documents.investmentsTitle': '80C & 80D Investment Proofs',
    'documents.investmentsDesc': 'Receipts for PPF, ELSS, Life Insurance, and Health Insurance.',
    'documents.homeLoanTitle': 'Home Loan Interest Certificate',
    'documents.homeLoanDesc': 'Interest and principal certificate issued by bank.',
    'documents.donationsTitle': 'Section 80G Donation Receipts',
    'documents.donationsDesc': '80G receipts with 10-digit 80G registration number.',

    // ─── AIS Page ──────────────────────────────────────────────────
    'ais.pageTitle': 'AIS & Form 26AS Statements',
    'ais.pageDesc': 'Review your Annual Information Statement and Tax Credit Statement for discrepancies.',
    'ais.reconcileBtn': 'Mark Mismatch as Reconciled',
    'ais.reconciledBadge': 'Reconciled ✓',

    // ─── Onboarding ────────────────────────────────────────────────
    'onboarding.welcomeTitle': 'Welcome to TaxSathi 👋',
    'onboarding.welcomeDesc': "Your tax journey doesn't have to be complicated. TaxSathi helps you understand, prepare, and review your taxes through one simple guided experience.",
    'onboarding.showTourBtn': 'Show Me What TaxSathi Adds',
    'onboarding.skipBtn': 'Skip for Now',
  },

  हिन्दी: {
    'common.positioningNote': 'आधिकारिक पोर्टल टैक्स सेवाएं प्रदान करता है। टैक्ससाथी आपकी टैक्स यात्रा को समझने, तैयार करने और नेविगेट करने में मदद करता है।',
    'common.whatTaxSathiAddsLink': 'टैक्ससाथी क्या जोड़ता है →',
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.next': 'आगे',
    'common.back': 'पीछे',
    'common.close': 'बंद करें',
    'common.continue': 'जारी रखें',
    'common.review': 'समीक्षा करें',
    'common.search': 'खोजें',
    'common.loading': 'लोड हो रहा है...',
    'common.actionRequired': 'कार्रवाई आवश्यक',
    'common.reconciled': 'समाधान किया गया',
    'common.pending': 'लंबित',
    'common.complete': 'पूर्ण',
    'common.missing': 'अनुपलब्ध',
    'common.ready': 'तैयार',

    'navigation.overview': 'अवलोकन',
    'navigation.services': 'सेवाएं',
    'navigation.taxJourney': 'मेरी टैक्स यात्रा',
    'navigation.taxCalculator': 'टैक्स कैलकुलेटर',
    'navigation.documents': 'दस्तावेज़',
    'navigation.findMyItr': 'मेरा ITR खोजें',
    'navigation.aisForm26as': 'AIS और फॉर्म 26AS',
    'navigation.askTaxSaathi': 'टैक्ससाथी से पूछें',
    'navigation.taxGlossary': 'टैक्स शब्दावली',
    'navigation.taxCalendar': 'टैक्स कैलेंडर',
    'navigation.settings': 'सेटिंग्स',
    'navigation.verifyPan': 'अपना PAN सत्यापित करें',
    'navigation.linkAadhaar': 'आधार लिंक करें',
    'navigation.instantEpan': 'तत्काल ई-पैन',
    'navigation.knowTan': 'TAN विवरण जानें',
    'navigation.epayTax': 'ई-पे टैक्स',
    'navigation.schemaValidator': 'ITR स्कीमा वैलिडेटर',
    'navigation.eProceedings': 'ई-कार्यवाही नोटिस केंद्र',
    'navigation.rectification': 'सुधार (धारा 154)',
    'navigation.exploreTools': 'टूल खोजें',
    'navigation.workspace': 'कार्यक्षेत्र',
    'navigation.more': 'अधिक',
    'navigation.signOut': 'लॉग आउट',
    'navigation.accountSettings': 'खाता सेटिंग्स',
    'navigation.privacyTitle': 'आपका डेटा निजी रहता है',
    'navigation.privacyDesc': 'हम आपकी टैक्स जानकारी के लिए बैंक-स्तरीय सुरक्षा का उपयोग करते हैं।',

    'landing.heroTitlePart1': 'अपनी टैक्स यात्रा को समझें,',
    'landing.heroTitlePart2': 'तैयार करें और नेविगेट करें।',
    'landing.heroDesc': 'आधिकारिक पोर्टल टैक्स सेवाएं प्रदान करता है। टैक्ससाथी आपको मार्गदर्शन और व्यक्तिगत जानकारी के साथ अपने करों को समझने में मदद करता है।',
    'landing.startJourney': 'मेरी टैक्स यात्रा शुरू करें',
    'landing.exploreTaxTools': 'टैक्स टूल खोजें',
    'landing.badgeAY': 'टैक्ससाथी AY 2026-27 तैयार',

    'dashboard.welcomeBack': 'वापसी पर स्वागत है, {name}',
    'dashboard.dashboardDesc': 'यहाँ आपकी व्यक्तिगत टैक्स तैयारी की स्थिति और अगले कदम हैं।',
    'dashboard.taxReadiness': 'आपकी फाइलिंग तैयारी',
    'dashboard.discoverAddsTitle': 'जानें टैक्ससाथी क्या जोड़ता है',
    'dashboard.exploreMatrixBtn': 'क्षमता मैट्रिक्स खोजें',

    'features.taxHealthScore.title': 'टैक्स हेल्थ स्कोर और अनुपालन मॉनिटर',
    'features.taxHealthScore.description': 'आपकी टैक्स तैयारी, दस्तावेज़ पूर्णता और मिलान स्थिति का वास्तविक समय मूल्यांकन।',
    'features.taxHealthScore.cta': 'हेल्थ स्कोर विश्लेषण देखें',
  },

  తెలుగు: {
    'common.positioningNote': 'అధికారిక పోర్టల్ పన్ను సేవలను అందిస్తుంది. టాక్స్ సాతీ మీ పన్ను ప్రయాణాన్ని అర్థం చేసుకోవడానికి, సిద్ధం చేయడానికి సహాయపడుతుంది.',
    'common.whatTaxSathiAddsLink': 'టాక్స్ సాతీ ఏమి జోడిస్తుంది →',
    'navigation.overview': 'అవలోకనం',
    'navigation.services': 'సేవల హబ్',
    'navigation.taxJourney': 'నా పన్ను ప్రయాణం',
    'navigation.taxCalculator': 'పన్ను కాలిక్యులేటర్',
    'navigation.documents': 'పత్రాలు',
    'navigation.findMyItr': 'నా ఐటిఆర్ కనుగొనండి',
    'navigation.aisForm26as': 'AIS & ఫారమ్ 26AS',
    'navigation.askTaxSaathi': 'టాక్స్ సాతీ ని అడగండి',
    'navigation.taxGlossary': 'పన్ను నిఘంటువు',
    'navigation.taxCalendar': 'పన్ను క్యాలెండర్',
    'navigation.settings': 'సెట్టింగ్‌లు',
    'dashboard.welcomeBack': 'స్వాగతం, {name}',
    'features.taxHealthScore.title': 'పన్ను ఆరోగ్య స్కోర్ & సమ్మతి మానిటర్',
    'features.taxHealthScore.description': 'మీ పన్ను సన్నాహక మరియు పత్రాల పరిపూర్ణత యొక్క నిజ-సమయ మూల్యాంకనం.',
  },

  தமிழ்: {
    'common.positioningNote': 'அதிகாரப்பூர்வ போர்டல் வரி சேவைகளை வழங்குகிறது. டாக்ஸ் சாதி உங்கள் வரி பயணத்தை புரிந்து கொள்ளவும் தயாரிக்கவும் உதவுகிறது.',
    'common.whatTaxSathiAddsLink': 'டாக்ஸ் சாதி என்ன சேர்க்கிறது →',
    'navigation.overview': 'மேலோட்டம்',
    'navigation.services': 'சேவைகள் மையம்',
    'navigation.taxJourney': 'என் வரி பயணம்',
    'navigation.taxCalculator': 'வரி கால்குலேட்டர்',
    'navigation.documents': 'ஆவணங்கள்',
    'navigation.findMyItr': 'என் ஐடிஆர் கண்டறியவும்',
    'navigation.aisForm26as': 'AIS & படிவம் 26AS',
    'navigation.askTaxSaathi': 'டாக்ஸ் சாதியிடம் கேளுங்கள்',
    'navigation.taxGlossary': 'வரி கலைச்சொற்கள்',
    'navigation.taxCalendar': 'வரி நாட்காட்டி',
    'navigation.settings': 'அமைப்புகள்',
    'dashboard.welcomeBack': 'நல்வரவு, {name}',
    'features.taxHealthScore.title': 'வரி ஆரோக்கிய மதிப்பெண் & இணக்க கண்காணிப்பு',
    'features.taxHealthScore.description': 'உங்கள் வரி தயாரிப்பு மற்றும் ஆவணங்களின் முழுமையான நிகழ்நேர மதிப்பீடு.',
  },

  ಕನ್ನಡ: {
    'common.positioningNote': 'అధికారిక ಪೋರ್ಟಲ್ ತೆರಿಗೆ સેવાಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಟ್ಯಾಕ್ಸ್ ಸಾಥಿ ನಿಮ್ಮ ತೆರಿಗೆ ಪ್ರಯಾಣವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು സഹായിಿಸುತ್ತದೆ.',
    'common.whatTaxSathiAddsLink': 'ಟ್ಯಾಕ್ಸ್ ಸಾಥಿ ఏమి ಸೇರಿಸುತ್ತದೆ →',
    'navigation.overview': 'ಅವಲೋಕನ',
    'navigation.services': 'సేವೆಗಳ ಹಬ್',
    'navigation.taxJourney': 'ನನ್ನ ತೆರಿಗೆ ಪ್ರಯಾಣ',
    'navigation.taxCalculator': 'ತೆರಿಗೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    'navigation.documents': 'ದಾಖಲೆಗಳು',
    'navigation.findMyItr': 'ನನ್ನ ITR ಹುಡುಕಿ',
    'navigation.aisForm26as': 'AIS & ಫಾರ್ಮ್ 26AS',
    'navigation.askTaxSaathi': 'ಟ್ಯಾಕ್ಸ್ ಸಾಥಿ ಕೇಳಿ',
    'navigation.taxGlossary': 'ತೆರಿಗೆ ಶಬ್ದಕೋಶ',
    'navigation.taxCalendar': 'ತೆರಿಗೆ ಕ್ಯಾಲೆಂಡರ್',
    'navigation.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'dashboard.welcomeBack': 'ಸ್ವಾಗತ, {name}',
    'features.taxHealthScore.title': 'ತೆರಿಗೆ ಆರೋಗ್ಯ స్కోರ್ & ಅನುಸರಣೆ ಮಾನಿಟರ್',
    'features.taxHealthScore.description': 'ನಿಮ್ಮ ತೆರಿಗೆ ಸಿದ್ಧತೆಯ ನೈಜ-సమಯ ಮೌಲ್ಯಮಾಪನ.',
  },

  বাংলা: {
    'common.positioningNote': 'অফিসিয়াল পোর্টাল কর পরিষেবা প্রদান করে। ট্যাক্সসাথী আপনার কর যাত্রা বুঝতে এবং প্রস্তুত করতে সহায়তা করে।',
    'common.whatTaxSathiAddsLink': 'ট্যাক্সসাথী কী যোগ করে →',
    'navigation.overview': 'অবলোকন',
    'navigation.services': 'সেবা কেন্দ্র',
    'navigation.taxJourney': 'আমার কর যাত্রা',
    'navigation.taxCalculator': 'কর ক্যালকুলেটর',
    'navigation.documents': 'নথিপত্র',
    'navigation.findMyItr': 'আমার ITR খুঁজুন',
    'navigation.aisForm26as': 'AIS এবং ফর্ম 26AS',
    'navigation.askTaxSaathi': 'ট্যাক্সসাথীকে জিজ্ঞাসা করুন',
    'navigation.taxGlossary': 'কর পরিভাষা',
    'navigation.taxCalendar': 'কর ক্যালেন্ডার',
    'navigation.settings': 'সেটিংস',
    'dashboard.welcomeBack': 'স্বাগতম, {name}',
    'features.taxHealthScore.title': 'ট্যাক্স হেলথ স্কোর এবং অনুপালন মনিটর',
    'features.taxHealthScore.description': 'আপনার কর প্রস্তুতি এবং নথিপত্র সম্পূর্ণতার রিয়েল-টাইম মূল্যায়ন।',
  },
};

export function useTranslation() {
  const { language } = useApp();

  const t = (key: string, params?: Record<string, any>): string => {
    const langDict = translations[language] || translations['English'];
    const engDict = translations['English'];

    let str =
      langDict[key] ||
      langDict[`landing.${key}`] ||
      langDict[`navigation.${key}`] ||
      langDict[`dashboard.${key}`] ||
      langDict[`common.${key}`] ||
      engDict[key] ||
      engDict[`landing.${key}`] ||
      engDict[`navigation.${key}`] ||
      engDict[`dashboard.${key}`] ||
      engDict[`common.${key}`];

    if (!str) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`[i18n] Missing translation key "${key}" for language "${language}".`);
      }
      str = key;
    }

    if (params && typeof str === 'string') {
      Object.keys(params).forEach((paramKey) => {
        str = str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(params[paramKey]));
      });
    }

    return str;
  };

  return { t, language };
}
