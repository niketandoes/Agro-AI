import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiUpload, FiCamera, FiAlertTriangle, FiCheckCircle, FiInfo,
  FiActivity, FiActivity as FiGauge, FiFileText, FiShare2, FiHeart, FiCloudRain,
  FiCalendar, FiShoppingBag, FiUsers, FiTrendingUp, FiGlobe,
  FiArrowRight, FiLoader, FiSun, FiWind, FiPlus, FiArrowLeft
} from 'react-icons/fi';
import { HiOutlineSparkles, HiOutlineCpuChip } from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import translations from '../locales';
import { jsPDF } from 'jspdf';


/* ─── Glowing Particles Overlay ─── */
function GlowingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 12 + 8,
      color: i % 3 === 0 ? 'rgba(34,197,94,0.25)' : i % 3 === 1 ? 'rgba(6,182,212,0.18)' : 'rgba(239,68,68,0.1)'
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, background: p.color }}
          animate={{
            y: [0, -35, 10, -20, 0],
            x: [0, 15, -15, 20, 0],
            opacity: [0.1, 0.6, 0.2, 0.5, 0.1],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─── Grid Background ─── */
function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.02] z-0"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    />
  );
}

/* ─── TRANSLATION DICTIONARY (7 LANGUAGES) ─── */
const TRANSLATIONS = {
  en: {
    doctorBadge: '🌿 AI Plant Doctor',
    heroTitle: 'Detect Plant Diseases Before They Destroy Your Yield',
    heroSub: 'Upload a leaf image and receive instant diagnosis, treatment recommendations, disease severity assessment, and prevention strategies.',
    uploadZoneTitle: 'Futuristic Crop Diagnosis Center',
    uploadZoneText: 'Drag & Drop leaf image or click to browse',
    supportLabel: 'Supports: JPG, JPEG, PNG | Simulated focus scoring',
    selectSample: 'Select Demonstration Sample Leaf:',
    sampleBlight: 'Tomato Leaf (Early Blight Alert)',
    sampleHealthy: 'Tomato Leaf (Healthy / Vigorous)',
    sampleWeed: 'Farm Weed (Unwanted Plant)',
    diagnosticsTitle: 'Neural Image Analysis Diagnostics',
    imgQuality: 'Image Focus Quality',
    lightQuality: 'Lighting Calibration',
    leafVisibility: 'Leaf Visibility Ratio',
    diagReady: 'Diagnosis Pipeline Ready',
    pipelineTitle: 'Active AI Diagnostics Pipeline',
    reportTitle: 'AI Pathology Diagnosis Report',
    plantLabel: 'Target Crop / Host Plant',
    diseaseLabel: 'Pathology / Disease Detected',
    confidenceLabel: 'Model Prediction Confidence',
    severityLabel: 'Pathology Severity Index',
    riskLabel: 'Pathogen Spreading Risk',
    progressionLabel: 'Disease Progression Stage',
    heatmapTitle: 'Pathology Visual Heatmap',
    affectedArea: 'Affected Hotspots Area',
    leafDamage: 'Foliar Damage Rating',
    spreadPattern: 'Vector Spread Pattern',
    meansTitle: 'What This Condition Means',
    treatmentTitle: 'AI Precision Treatment Plan',
    severityMeterTitle: 'Active Severity Dial',
    yieldLoss: 'Projected Crop Yield Loss',
    successRate: 'Treatment Success Probability',
    preventionTitle: 'Long-term Prevention Strategy',
    weatherTitle: 'Pathogen Microclimate Forecast',
    weatherDesc: 'High relative humidity indexes trigger faster spore propagation and leaf colonization.',
    recoveryTitle: 'Intervention Recovery Timeline',
    productsTitle: 'Recommended Bio-Control Products',
    casesTitle: 'Similar Regional Success Stories',
    downloadTitle: 'Export Health Records',
    btnPDF: 'Download PDF Health Report',
    btnShare: 'Share with Extension Officer',
    btnSave: 'Save to Crop Records',
    // Crop Details - Blight
    plantVal: 'Tomato (Solanum lycopersicum)',
    diseaseVal: 'Early Blight (Alternaria solani)',
    severityVal: 'Moderate',
    riskVal: 'Medium',
    progressionVal: 'Early Stage',
    meansVal: 'Early Blight is a destructive fungal pathogen. It starts as concentric brown concentric leaf spots (bullseye shape). Left untreated, it defoliates crops and reduces yield by up to 30%.',
    step1: 'Sanitize canopy by pruning infected lowest foliage.',
    step2: 'Apply organic Copper Fungicide to prevent spore germination.',
    step3: 'Pivot to drip irrigation; avoid splash-prone overhead sprinklers.',
    step4: 'Perform field diagnostics every 72 hours.',
    prev1: 'Enhance air circulation by widening row spacing.',
    prev2: 'Irrigate early in morning to allow leaf surfaces to dry rapidly.',
    prev3: 'Practice a 3-year crop rotation schedule away from nightshades.',
    prev4: 'Introduce disease-resistant hybrid cultivars in future cycles.',
    forecastToday: 'Medium Risk',
    forecastTom: 'High Risk (Rain Forecast)',
    forecastWeek: 'Low Risk (Dry Climate)',
    recDay1: 'Pathogen proliferation stabilized.',
    recDay5: 'Fungicide stops spore spreading.',
    recDay10: 'New healthy node shoots budding.',
    recDay15: 'Active turgor & green growth restored.',
    prod1Name: 'Copper Fungicide Spray',
    prod1Desc: 'Fungal spore membrane disruptor.',
    prod1Freq: 'Apply every 7 to 10 days.',
    prod2Name: 'Cold-Pressed Neem Oil',
    prod2Desc: 'Natural organic insect repellent & tonic.',
    prod2Freq: 'Apply weekly at sundown.',
    prod3Name: 'Bacillus subtilis Bio-Control',
    prod3Desc: 'Beneficial bacteria competing against pathogens.',
    prod3Freq: 'Apply bi-weekly as soil drench.',
    caseA: 'Farmer Sanjay: Stabilized Early Blight in 14 days (93% crop recovery).',
    caseB: 'Farmer Meena: Broad copper application secured 89% yield preservation.',
    // Crop Details - Healthy
    diseaseValH: 'Healthy Plant (No Infection)',
    severityValH: 'None / Safe',
    riskValH: 'Minimal',
    progressionValH: 'N/A',
    meansValH: 'The plant foliage exhibits optimal cellular structure. Strong green chloroplastic pigmentation indicates highly active photosynthesis and balanced nutrient metabolization.',
    step1H: 'Continue monitoring microclimate parameters via Rover.',
    step2H: 'Maintain standard moisture intervals based on soil sensors.',
    step3H: 'Ensure adequate trace micro-nutrients during flowering.',
    step4H: 'No chemical intervention required.',
    prev1H: 'Maintain uniform soil moisture using automatic drip lines.',
    prev2H: 'Apply balanced organic bio-compost around roots monthly.',
    prev3H: 'Maintain wide weeding buffer zones around crops.',
    prev4H: 'Prune decaying yellow lower leaves to prevent splash infection.',
    forecastTodayH: 'Low Risk',
    forecastTomH: 'Low Risk',
    forecastWeekH: 'Low Risk',
    recDay1H: 'Turgor pressure remains fully high.',
    recDay5H: 'Vibrant vegetative shoots emerging.',
    recDay10H: 'Flowering nodes developing on schedule.',
    recDay15: 'Fruit setting begins in optimal conditions.',
    prod1NameH: 'Organic Bio-Compost',
    prod1DescH: 'Rich microbial soil amendment.',
    prod1FreqH: 'Incorporate monthly into root zones.',
    prod2NameH: 'Liquid Kelp Extract',
    prod2DescH: 'Organic growth catalyst & hormone booster.',
    prod2FreqH: 'Foliar spray once every 14 days.',
    prod3NameH: 'Arbuscular Mycorrhizal Fungi',
    prod3DescH: 'Beneficial root symbiotic bio-inoculant.',
    prod3FreqH: 'Apply once during sowing or transplanting.',
    caseAH: 'Farmer Rohan: Managed healthy baseline yielding 28% higher tonnage.',
    caseBH: 'Farmer Preeti: Zero disease outbreaks recorded via sensor-guided scheduling.',
    accuracyStat: 'Detection Accuracy',
    trainedStat: 'Plant Images Trained',
    classesStat: 'Disease Classes',
    foliarDiagnosticsMap: 'Foliar Diagnostics Map',
    heatmapDesc: 'Select a sample or upload a leaf image to generate the visual diagnostic heatmap.',
    stepImageUpload: 'Image Upload',
    stepPreprocessing: 'Preprocessing',
    stepFeatureExtraction: 'Feature Extraction',
    stepDiseaseDetection: 'Disease Detection',
    stepConfidenceAnalysis: 'Confidence Analysis',
    stepTreatmentGeneration: 'Treatment Generation',
    metricsDial: 'Metrics Dial',
    forecastingEngine: 'Forecasting Engine',
    today: 'Today',
    tomorrow: 'Tomorrow',
    nextWeek: 'Next Week',
    lowRisk: 'Low Risk',
    recoveryBlueprint: 'Recovery Blueprint',
    immediateCleanse: 'Immediate Cleanse',
    treatmentDose: 'Treatment Dose',
    irrigationSwitch: 'Irrigation Switch',
    canopyMonitoring: 'Canopy Monitoring',
    step1Title: 'Step 1',
    step2Title: 'Step 2',
    step3Title: 'Step 3',
    step4Title: 'Step 4',
    day1Title: 'Day 1',
    day5Title: 'Day 5',
    day10Title: 'Day 10',
    day15Title: 'Day 15',
    rehabTracking: 'Crop Rehabilitation Tracking',
    preventionProtocols: 'Prevention Protocols',
    improveAirflow: 'Improve Airflow',
    avoidOverwatering: 'Avoid Overwatering',
    rotateCrops: 'Rotate Crops',
    cropSpacing: 'Crop Spacing',
    agronomistTrustLogs: 'Agronomist Trust Logs',
    reportManagement: 'Report Management',
    appFrequency: 'Application Frequency',
    recoveryEffectiveness: 'Recovery Effectiveness',
    impactLabel: 'Impact',
    case01: 'Case 01',
    case02: 'Case 02',
    gujaratZone: 'Zone 4 Area, Gujarat',
    maharashtraZone: 'West Basin, Maharashtra',
    impact1: 'Immediate pathogen barrier',
    impact2: 'Repels vector pests & molds',
    impact3: 'Enhances crop root microflora',
    safeClimate: 'Low weather-induced pathogen risk. Safe climate conditions.',
    fruitingVolume: 'Fruiting reaches full volume.',
    bioDoseRecommender: 'AI Bio-Dose Recommender',
    pathologyFlagged: 'Pathology Flagged',
    healthyBaseline: 'Healthy Baseline',
    moderate: 'MODERATE',
    optimal: 'OPTIMAL',
    nonePerfect: 'None / Perfect',
    localized: 'Localized',
    na: 'N/A',
    registryLabel: 'AI Plant Doctor Registry',
    pdfAlert: 'Mock Action: PDF Download Triggered Successfully!',
    shareAlert: 'Mock Action: Report Shared Link Copied!',
    saveAlert: 'Mock Action: Report Saved to Farm Logs Database!',
    dragOrSelect: 'Drag Leaf PNG/JPG or Select File'
  },
  hi: {
    doctorBadge: '🌿 एआई प्लांट डॉक्टर',
    heroTitle: 'फसल खराब होने से पहले पौधों के रोगों का पता लगाएं',
    heroSub: 'पत्ती की तस्वीर अपलोड करें और तुरंत बीमारी का निदान, उपचार के सुझाव, गंभीरता का आकलन और रोकथाम की रणनीतियां प्राप्त करें।',
    uploadZoneTitle: 'भविष्यवादी फसल निदान केंद्र',
    uploadZoneText: 'पत्ती की तस्वीर खींचें/अपलोड करें या फाइल चुनें',
    supportLabel: 'समर्थित प्रारूप: JPG, JPEG, PNG | ऑटो फोकस स्कोरिंग',
    selectSample: 'प्रदर्शन पत्ती का नमूना चुनें:',
    sampleBlight: 'टमाटर पत्ती (अगेती झुलसा रोग)',
    sampleHealthy: 'टमाटर पत्ती (स्वस्थ और सशक्त)',
    sampleWeed: 'खेत की खरपतवार (अवांछित पौधा)',
    diagnosticsTitle: 'न्यूरल इमेज विश्लेषण डायग्नोस्टिक्स',
    imgQuality: 'इमेज फोकस गुणवत्ता',
    lightQuality: 'प्रकाश अंशांकन',
    leafVisibility: 'पत्ती दृश्यता अनुपात',
    diagReady: 'निदान पाइपलाइन तैयार है',
    pipelineTitle: 'सक्रिय एआई निदान पाइपलाइन',
    reportTitle: 'एआई रोग निदान रिपोर्ट',
    plantLabel: 'लक्षित फसल / पौधा',
    diseaseLabel: 'पाया गया रोग / पैथोलॉजी',
    confidenceLabel: 'निदान सटीकता दर',
    severityLabel: 'रोग गंभीरता सूचकांक',
    riskLabel: 'रोग फैलने का जोखिम',
    progressionLabel: 'रोग प्रगति चरण',
    heatmapTitle: 'रोग विजुअल हीटमैप',
    affectedArea: 'प्रभावित हॉटस्पॉट क्षेत्र',
    leafDamage: 'पत्ती नुकसान रेटिंग',
    spreadPattern: 'रोग प्रसार पैटर्न',
    meansTitle: 'इस बीमारी का क्या अर्थ है',
    treatmentTitle: 'एआई सटीक उपचार योजना',
    severityMeterTitle: 'सक्रिय गंभीरता मीटर',
    yieldLoss: 'अनुमानित फसल नुकसान',
    successRate: 'उपचार सफलता दर',
    preventionTitle: 'दीर्घकालिक रोकथाम रणनीति',
    weatherTitle: 'रोग सूक्ष्म जलवायु पूर्वानुमान',
    weatherDesc: 'हवा में अधिक नमी और आर्द्रता होने से बीमारी तेजी से पत्तों पर फैलती है।',
    recoveryTitle: 'उपचार सुधार समयरेखा',
    productsTitle: 'अनुशंसित जैविक उत्पाद',
    casesTitle: 'आसपास के किसानों की सफलता की कहानियां',
    downloadTitle: 'स्वास्थ्य रिपोर्ट निर्यात करें',
    btnPDF: 'पीडीएफ स्वास्थ्य रिपोर्ट डाउनलोड करें',
    btnShare: 'कृषि अधिकारी के साथ साझा करें',
    btnSave: 'इतिहास में सहेजें',
    plantVal: 'टमाटर (सोलेनम लाइकोपेर्सिकम)',
    diseaseVal: 'अगेती झुलसा (अल्टरनेरिया सोलानी)',
    severityVal: 'मध्यम',
    riskVal: 'मध्यम',
    progressionVal: 'शुरुआती चरण',
    meansVal: 'अगेती झुलसा एक कवक (फंगस) जनित रोग है। यह पत्तों पर भूरे रंग के गोल छल्लेदार धब्बों के रूप में शुरू होता है। यदि इसका इलाज न किया जाए, तो यह फसल की पत्तियों को गिरा देता है और पैदावार को 30% तक कम कर देता है।',
    step1: 'सबसे नीचे की संक्रमित पत्तियों को काटकर हटा दें।',
    step2: 'फंगस को फैलने से रोकने के लिए तांबा कवकनाशी (कॉपर फंगिसाइड) का छिड़काव करें।',
    step3: 'सिंचाई के लिए ड्रिप विधि अपनाएं; ऊपर से पानी छिड़कने वाले स्प्रिंकलर्स से बचें।',
    step4: 'हर 72 घंटे में खेत की पत्तियों की जांच करते रहें।',
    prev1: 'हवा के प्रवाह को बढ़ाने के लिए फसलों के बीच दूरी बढ़ाएं।',
    prev2: 'सुबह जल्दी सिंचाई करें ताकि पत्तों की सतह दिन में जल्दी सूख सके।',
    prev3: 'तीन साल तक टमाटर और आलू की जगह अन्य फसलें लगाएं।',
    prev4: 'भविष्य में रोग-प्रतिरोधी संकर किस्म के बीजों का उपयोग करें।',
    forecastToday: 'मध्यम जोखिम',
    forecastTom: 'उच्च जोखिम (बारिश की संभावना)',
    forecastWeek: 'कम जोखिम (शुष्क मौसम)',
    recDay1: 'बीमारी का प्रसार स्थिर हुआ।',
    recDay5: 'कवकनाशी ने फंगस को फैलने से रोका।',
    recDay10: 'पौधे में नई स्वस्थ पत्तियां आने लगीं।',
    recDay15: 'पौधा फिर से पूरी तरह स्वस्थ हो गया।',
    prod1Name: 'कॉपर फंगिसाइड स्प्रे',
    prod1Desc: 'फंगल बीजाणुओं को नष्ट करने वाला स्प्रे।',
    prod1Freq: 'हर 7 से 10 दिनों में छिड़काव करें।',
    prod2Name: 'कोल्ड-प्रेस नीम का तेल',
    prod2Desc: 'प्राकृतिक कीट विकर्षक और स्वास्थ्य वर्धक।',
    prod2Freq: 'सप्ताह में एक बार सूर्यास्त के समय लगाएं।',
    prod3Name: 'बैसिलस सबटिलिस बायो-कंट्रोल',
    prod3Desc: 'फफूंद से लड़ने वाले मित्र बैक्टीरिया।',
    prod3Freq: 'मिट्टी में मिलाने के लिए हर 14 दिन में उपयोग करें।',
    caseA: 'किसान संजय: 14 दिनों में अगेती झुलसा को नियंत्रित किया (93% फसल रिकवरी)।',
    caseB: 'किसान मीना: तांबे के स्प्रे से 89% पैदावार सुरक्षित की।',
    // Crop Details - Healthy
    diseaseValH: 'स्वस्थ पौधा (कोई संक्रमण नहीं)',
    severityValH: 'शून्य / सुरक्षित',
    riskValH: 'न्यूनतम',
    progressionValH: 'लागू नहीं',
    meansValH: 'पौधा पूरी तरह स्वस्थ है। पत्तियों का गहरा हरा रंग और कोशिकाओं का तनाव दर्शाता है कि प्रकाश संश्लेषण (फोटोसिंथेसिस) और पोषण अवशोषण बिल्कुल सही ढंग से हो रहा है।',
    step1H: 'रोवर के माध्यम से खेत के मौसम की निगरानी जारी रखें।',
    step2H: 'मिट्टी के सेंसर के आधार पर सिंचाई का सामान्य अंतराल बनाए रखें।',
    step3H: 'फूल आने के दौरान आवश्यक सूक्ष्म पोषक तत्व प्रदान करें।',
    step4H: 'किसी रासायनिक हस्तक्षेप की आवश्यकता नहीं है।',
    prev1H: 'ड्रिप सिंचाई का उपयोग कर मिट्टी में नमी का स्तर एक समान रखें।',
    prev2H: 'जड़ों के पास हर महीने जैविक जैविक खाद डालें।',
    prev3H: 'पौधों के चारों ओर खरपतवार नियंत्रण बफर ज़ोन बनाए रखें।',
    prev4H: 'जमीन के पास की सड़ी-पीली पत्तियों को हटाते रहें।',
    forecastTodayH: 'कम जोखिम',
    forecastTomH: 'कम जोखिम',
    forecastWeekH: 'कम जोखिम',
    recDay1H: 'पत्तियों का तना मजबूत बना हुआ है।',
    recDay5H: 'नई हरी टहनियां बाहर आ रही हैं।',
    recDay10H: 'फूलों की कलियां सही समय पर विकसित हो रही हैं।',
    recDay15: 'अनुकूल परिस्थितियों में फल बनना शुरू हो गया है।',
    prod1NameH: 'जैविक बायो-कम्पोस्ट',
    prod1DescH: 'मिट्टी को समृद्ध करने वाली प्राकृतिक खाद।',
    prod1FreqH: 'महीने में एक बार जड़ों के पास डालें।',
    prod2NameH: 'तरल समुद्री शैवाल का अर्क',
    prod2DescH: 'पौधों के विकास को बढ़ावा देने वाला टॉनिक।',
    prod2FreqH: 'हर 14 दिन में पत्तों पर स्प्रे करें।',
    prod3NameH: 'माइकोराइजा फंगस बायो-इनोक्युलेंट',
    prod3DescH: 'जड़ों के विकास में मदद करने वाला मित्र कवक।',
    prod3FreqH: 'बुवाई या रोपाई के समय एक बार उपयोग करें।',
    caseAH: 'किसान रोहन: रोवर के सहयोग से 28% अधिक पैदावार प्राप्त की।',
    caseBH: 'किसान प्रीति: स्वचालित नमी शेड्यूलिंग से एक भी बीमारी नहीं आई।',
    accuracyStat: 'निदान सटीकता',
    trainedStat: 'प्रशिक्षित पौधे चित्र',
    classesStat: 'रोग श्रेणियां',
    foliarDiagnosticsMap: 'पर्ण निदान मानचित्र',
    heatmapDesc: 'विजुअल डायग्नोस्टिक हीटमैप उत्पन्न करने के लिए एक नमूना चुनें या पत्ती की छवि अपलोड करें।',
    stepImageUpload: 'छवि अपलोड',
    stepPreprocessing: 'पूर्व-प्रसंस्करण',
    stepFeatureExtraction: 'सुविधा निष्कर्षण',
    stepDiseaseDetection: 'रोग पहचान',
    stepConfidenceAnalysis: 'विश्वास विश्लेषण',
    stepTreatmentGeneration: 'उपचार पीढ़ी',
    metricsDial: 'मेट्रिक्स डायल',
    forecastingEngine: 'पूर्वानुमान इंजन',
    today: 'आज',
    tomorrow: 'कल',
    nextWeek: 'अगले सप्ताह',
    lowRisk: 'कम जोखिम',
    recoveryBlueprint: 'सुधार ब्लूप्रिंट',
    immediateCleanse: 'तत्काल सफाई',
    treatmentDose: 'उपचार खुराक',
    irrigationSwitch: 'सिंचाई बदलाव',
    canopyMonitoring: 'चंदवा निगरानी',
    step1Title: 'चरण 1',
    step2Title: 'चरण 2',
    step3Title: 'चरण 3',
    step4Title: 'चरण 4',
    day1Title: 'दिन 1',
    day5Title: 'दिन 5',
    day10Title: 'दिन 10',
    day15Title: 'दिन 15',
    rehabTracking: 'फसल पुनर्वास ट्रैकिंग',
    preventionProtocols: 'रोकथाम प्रोटोकॉल',
    improveAirflow: 'वायु प्रवाह सुधारें',
    avoidOverwatering: 'अत्यधिक सिंचाई से बचें',
    rotateCrops: 'फसल चक्र अपनाएं',
    cropSpacing: 'फसलों में दूरी',
    agronomistTrustLogs: 'कृषि विशेषज्ञ ट्रस्ट लॉग',
    reportManagement: 'रिपोर्ट प्रबंधन',
    appFrequency: 'छिड़काव आवृत्ति',
    recoveryEffectiveness: 'सुधार प्रभावशीलता',
    impactLabel: 'प्रभाव',
    case01: 'मामला 01',
    case02: 'मामला 02',
    gujaratZone: 'क्षेत्र 4 क्षेत्र, गुजरात',
    maharashtraZone: 'पश्चिम बेसिन, महाराष्ट्र',
    impact1: 'तत्काल रोगज़नक़ बाधा',
    impact2: 'कीटों और फफूंद को रोकता है',
    impact3: 'फसल जड़ माइक्रोफ्लोरा को बढ़ाता है',
    safeClimate: 'कम रोगजनक जोखिम। सुरक्षित जलवायु परिस्थितियां।',
    fruitingVolume: 'फल बनना पूरे शबाब पर है।',
    bioDoseRecommender: 'एआई बायो-डोज अनुशंसाकर्ता',
    pathologyFlagged: 'बीमारी पाई गई',
    healthyBaseline: 'स्वस्थ आधार रेखा',
    moderate: 'मध्यम',
    optimal: 'उत्कृष्ट',
    nonePerfect: 'कोई नहीं / उत्तम',
    localized: 'स्थानीयकृत',
    na: 'लागू नहीं',
    registryLabel: 'एआई प्लांट डॉक्टर रजिस्ट्री',
    pdfAlert: 'कृत्रिम क्रिया: पीडीएफ डाउनलोड सफलतापूर्वक शुरू किया गया!',
    shareAlert: 'कृत्रिम क्रिया: रिपोर्ट साझा करने का लिंक कॉपी किया गया!',
    saveAlert: 'कृत्रिम क्रिया: रिपोर्ट फार्म लॉग डेटाबेस में सहेजा गया!',
    dragOrSelect: 'पत्ती की फाइल (PNG/JPG) यहाँ खींचें या चुनें'
  },
  mr: {
    doctorBadge: '🌿 एआय प्लांट डॉक्टर',
    heroTitle: 'पिकांचे नुकसान होण्यापूर्वी रोगांचे निदान करा',
    heroSub: 'पानांचे छायाचित्र अपलोड करा आणि त्वरित रोगाचे निदान, उपचारांचे मार्गदर्शन, तीव्रता आणि प्रतिबंधात्मक उपाय मिळवा.',
    uploadZoneTitle: 'भविष्यकालीन पीक निदान केंद्र',
    uploadZoneText: 'पानाचा फोटो ड्रॅग करा किंवा फाईल सिलेक्ट करा',
    supportLabel: 'सपोर्टेड फॉरमॅट्स: JPG, JPEG, PNG | ऑटो फोकस स्कोअर',
    selectSample: 'तपासणीसाठी पानाचा नमुना निवडा:',
    sampleBlight: 'टोमॅटो पान (लवकर येणारा करपा रोग)',
    sampleHealthy: 'टोमॅटो पान (निरोगी आणि सशक्त)',
    sampleWeed: 'शेतातील तण (अनावश्यक वनस्पती)',
    diagnosticsTitle: 'न्यूरल इमेज विश्लेषण डायग्नोस्टिक्स',
    imgQuality: 'इमेज फोकस दर्जा',
    lightQuality: 'प्रकाश कॅलिब्रेशन',
    leafVisibility: 'पान दृश्यमानता प्रमाण',
    diagReady: 'निदान यंत्रणा तयार आहे',
    pipelineTitle: 'सक्रिय एआय निदान यंत्रणा',
    reportTitle: 'एआय रोग निदान अहवाल',
    plantLabel: 'लक्षित पीक / वनस्पती',
    diseaseLabel: 'पाळलेला रोग / आजार',
    confidenceLabel: 'निदान अचूकता दर',
    severityLabel: 'रोग तीव्रता निर्देशांक',
    riskLabel: 'रोग पसरण्याचा धोका',
    progressionLabel: 'रोग वाढीची पायरी',
    heatmapTitle: 'रोग विजुअल हीटमॅप',
    affectedArea: 'बाधित क्षेत्रफळ',
    leafDamage: 'पानांचे नुकसान रेटिंग',
    spreadPattern: 'रोग प्रसार पद्धत',
    meansTitle: 'या रोगाचा नेमका अर्थ काय',
    treatmentTitle: 'एआय अचूक उपचार योजना',
    severityMeterTitle: 'सक्रिय तीव्रता मीटर',
    yieldLoss: 'अंदाजित पीक घट',
    successRate: 'उपचार यशस्वी होण्याची शक्यता',
    preventionTitle: 'दीर्घकालीन प्रतिबंधात्मक उपाय',
    weatherTitle: 'रोग सूक्ष्म हवामान अंदाज',
    weatherDesc: 'हवेमध्ये जास्त दमटपणा किंवा आर्द्रता असल्यास बुरशीचे बीजाणू पानांवर वेगाने पसरतात.',
    recoveryTitle: 'उपचार सुधारणा वेळापत्रक',
    productsTitle: 'शिफारस केलेली जैविक उत्पादने',
    casesTitle: 'शेतकऱ्यांचे यशोगाथा अनुभव',
    downloadTitle: 'आरोग्य अहवाल डाऊनलोड',
    btnPDF: 'अहवाल पीडीएफ डाउनलोड करा',
    btnShare: 'कृषी सहाय्यकांसोबत शेअर करा',
    btnSave: 'पीक इतिहासामध्ये जतन करा',
    plantVal: 'टोमॅटो (सोलेनम लाइकोपेर्सिकम)',
    diseaseVal: 'लवकर येणारा करपा (अल्टरनेरिया सोलानी)',
    severityVal: 'मध्यम',
    riskVal: 'मध्यम',
    progressionVal: 'सुरुवातीची अवस्था',
    meansVal: 'लवकर येणारा करपा हा बुरशीजन्य रोग आहे. पानांवर गोल तपकिरी छल्लेदार ठिपके पडल्याने याची सुरुवात होते. वेळीच उपचार न केल्यास पाने गळतात आणि पिकाचे उत्पादन ३०% पर्यंत घटू शकते.',
    step1: 'खालची संक्रमित पाने कापून नष्ट करा.',
    step2: 'बुरशीचा प्रादुर्भाव रोखण्यासाठी कॉपर बुरशीनाशकाची फवारणी करा.',
    step3: 'ठिबक सिंचनाचा वापर करा; पानांवर पाणी उडवणे टाळा.',
    step4: 'दर ३ दिवसांनी शेतातील पिकांची पाहणी करा.',
    prev1: 'हवा खेळती राहण्यासाठी पिकांमध्ये योग्य अंतर ठेवा.',
    prev2: 'सकाळी लवकर पाणी द्या जेणेकरून पानांवरील पाणी उन्हाने लवकर सुकेल.',
    prev3: 'सलग तीन वर्षे एकाच जमिनीत टोमॅटो आणि बटाटे लावणे टाळा.',
    prev4: 'भविष्यकाळात रोग-प्रतिरोधक वाणांचा वापर करा.',
    forecastToday: 'मध्यम धोका',
    forecastTom: 'उच्च धोका (पावसाचा अंदाज)',
    forecastWeek: 'कमी धोका (कोरडे हवामान)',
    recDay1: 'रोगाचा प्रादुर्भाव नियंत्रित झाला.',
    recDay5: 'बुरशीनाशकामुळे बुरशीचा प्रसार थांबला.',
    recDay10: 'नवीन निरोगी पाने फुटू लागली.',
    recDay15: 'झाड पुन्हा पूर्ववत निरोगी झाले.',
    prod1Name: 'कॉपर फंगिसाइड स्प्रे',
    prod1Desc: 'बुरशीच्या पेशी नष्ट करणारा स्प्रे.',
    prod1Freq: 'दर ७ ते १० दिवसांनी फवारणी करा.',
    prod2Name: 'कोल्ड-प्रेस कडुनिंब तेल',
    prod2Desc: 'नैसर्गिक कीटकनाशक आणि वनस्पती टॉनिक.',
    prod2Freq: 'आठवड्यातून एकदा सायंकाळी फवारणी करा.',
    prod3Name: 'बॅसिलस सबटिलिस बायो-कंट्रोल',
    prod3Desc: 'फायदेशीर जिवाणू बुरशीशी स्पर्धा करतात.',
    prod3Freq: 'दर १४ दिवसांनी जमिनीतून आळवणी (ड्रेंचिंग) करा.',
    caseA: 'शेतकरी संजय: १४ दिवसांत करपा रोग नियंत्रित केला (९३% पीक सुधारणा).',
    caseB: 'शेतकरी मीना: कॉपर फवारणीने ८९% पीक वाचवले.',
    // Crop Details - Healthy
    diseaseValH: 'निरोगी झाड (कोणताही प्रादुर्भाव नाही)',
    severityValH: 'काहीही नाही / सुरक्षित',
    riskValH: 'किमान',
    progressionValH: 'लागू नाही',
    meansValH: 'वनस्पती पूर्णपणे निरोगी आहे. पानांचा गडद हिरवा रंग दर्शवतो की प्रकाशसंश्लेषण आणि अन्नद्रव्ये शोषण्याची प्रक्रिया उत्तम प्रकारे सुरू आहे.',
    step1H: 'रोवरच्या माध्यमातून शेतातील हवामानावर लक्ष ठेवा.',
    step2H: 'सेंसरच्या आधारे सिंचनाचे योग्य वेळापत्रक चालू ठेवा.',
    step3H: 'फुलकळीच्या अवस्थेत आवश्यक सूक्ष्म अन्नद्रव्ये द्या.',
    step4H: 'रासायनिक औषधांच्या फवारणीची गरज नाही.',
    prev1H: 'ठिबक सिंचन वापरून जमिनीतील ओलावा नियंत्रित ठेवा.',
    prev2H: 'दरमहा झाडांच्या मुळांशी सेंद्रिय खत द्या.',
    prev3H: 'झाडांच्या भोवती तणमुक्त पट्टा ठेवा.',
    prev4H: 'जमिनीलगतची सुकलेली पिवळी पाने काढून टाका.',
    forecastTodayH: 'कमी धोका',
    forecastTomH: 'कमी धोका',
    forecastWeekH: 'कमी धोका',
    recDay1H: 'पानांची तजेला टिकून आहे.',
    recDay5H: 'नवीन फुटवे आणि शेंडे येत आहेत.',
    recDay10H: 'फुलांच्या कळ्या वेळेवर उमलत आहेत.',
    recDay15: 'योग्य हवामानात फळे धरू लागली आहेत.',
    prod1NameH: 'सेंद्रिय बायो-कंपोस्ट',
    prod1DescH: 'जमीन सुपीक करणारे नैसर्गिक खत.',
    prod1FreqH: 'महिन्यातून एकदा मातीत मिसळा.',
    prod2NameH: 'द्रवरूप सीव्हीड अर्क',
    prod2DescH: 'उत्पादन वाढवणारे सेंद्रिय टॉनिक.',
    prod2FreqH: 'दर १४ दिवसांनी पानांवर फवारणी करा.',
    prod3NameH: 'मायकोरायझा जैविक बुरशी',
    prod3DescH: 'मुळांच्या वाढीसाठी फायदेशीर जिवाणू खत.',
    prod3FreqH: 'लागवड करताना एकदाच मातीत द्या.',
    accuracyStat: 'निदान अचूकता',
    trainedStat: 'प्रशिक्षित पानांचे फोटो',
    classesStat: 'रोगांचे प्रकार',
    foliarDiagnosticsMap: 'पानांचे रोग निदान नकाशा',
    heatmapDesc: 'व्हिज्युअल रोग निदान नकाशा तयार करण्यासाठी पानाचा फोटो अपलोड करा किंवा नमुना निवडा.',
    stepImageUpload: 'छायाचित्र अपलोड',
    stepPreprocessing: 'पूर्व-प्रक्रिया',
    stepFeatureExtraction: 'वैशिष्ट्य निष्कर्ष',
    stepDiseaseDetection: 'रोग ओळख',
    stepConfidenceAnalysis: 'अचूकता विश्लेषण',
    stepTreatmentGeneration: 'उपचार शिफारस',
    metricsDial: 'मोजमाप डायल',
    forecastingEngine: 'हवामान अंदाज इंजिन',
    today: 'आज',
    tomorrow: 'उद्या',
    nextWeek: 'पुढील आठवड्यात',
    lowRisk: 'कमी धोका',
    recoveryBlueprint: 'सुधारणा आराखडा',
    immediateCleanse: 'त्वरित स्वच्छता',
    treatmentDose: 'उपचार डोस',
    irrigationSwitch: 'सिंचन बदल',
    canopyMonitoring: 'पिक देखरेख',
    step1Title: 'पायरी १',
    step2Title: 'पायरी २',
    step3Title: 'पायरी ३',
    step4Title: 'पायरी ४',
    day1Title: 'दिवस १',
    day5Title: 'दिवस ५',
    day10Title: 'दिवस १०',
    day15Title: 'दिवस १५',
    rehabTracking: 'पीक सुधारणा ट्रॅकिंग',
    preventionProtocols: 'प्रतिबंधात्मक नियम',
    improveAirflow: 'हवा खेळती ठेवा',
    avoidOverwatering: 'जास्त पाणी देणे टाळा',
    rotateCrops: 'पिकांची अदलाबदल',
    cropSpacing: 'पिकांमधील अंतर',
    agronomistTrustLogs: 'कृषी शास्त्रज्ञ यशोगाथा',
    reportManagement: 'अहवाल व्यवस्थापन',
    appFrequency: 'वापरण्याची वारंवारता',
    recoveryEffectiveness: 'गुणकारकता दर',
    impactLabel: 'परिणाम',
    case01: 'केस ०१',
    case02: 'केस ०२',
    gujaratZone: 'झोन ४ क्षेत्र, गुजरात',
    maharashtraZone: 'पश्चिम खोरे, महाराष्ट्र',
    impact1: 'बुरशीचा प्रादुर्भाव त्वरित रोखतो',
    impact2: 'कीड आणि बुरशी प्रतिबंधित करतो',
    impact3: 'मुळांच्या निरोगी वाढीस चालना देतो',
    safeClimate: 'बुरशी पसरण्याचा कमी धोका. हवामान सुरक्षित आहे.',
    fruitingVolume: 'पिकाला पूर्ण फळधारणा झाली आहे.',
    bioDoseRecommender: 'एआई बायो-डोस शिफारस यंत्रणा',
    pathologyFlagged: 'रोगग्रस्त आढळले',
    healthyBaseline: 'स्वस्थ आधार रेखा',
    moderate: 'मध्यम',
    optimal: 'उत्कृष्ट',
    nonePerfect: 'काहीही नाही / उत्तम',
    localized: 'स्थानिककृत',
    na: 'लागू नाही',
    registryLabel: 'एआय प्लांट डॉक्टर नोंदणी',
    pdfAlert: 'काल्पनिक कृती: पीडीएफ यशस्विरित्या डाऊनलोड झाली!',
    shareAlert: 'काल्पनिक कृती: अहवाल शेअर लिंक कॉपी केली!',
    saveAlert: 'काल्पनिक कृती: अहवाल फार्म लॉग डेटाबेसमध्ये जतन केला!',
    dragOrSelect: 'पानाची फाईल (PNG/JPG) येथे ड्रॅग करा किंवा निवडा'
  },
  ta: {
    doctorBadge: '🌿 AI தாவர மருத்துவர்',
    heroTitle: 'பயிர்கள் அழியும் முன் நோய்களைக் கண்டறியுங்கள்',
    heroSub: 'இலை புகைப்படத்தை பதிவேற்றி, உடனுக்குடன் நோய் கண்டறிதல், சிகிச்சை முறைகள், நோயின் தீவிரம் மற்றும் தடுப்பு வழிகளைப் பெறுங்கள்.',
    uploadZoneTitle: 'எதிர்கால பயிர் நோய் கண்டறியும் மையம்',
    uploadZoneText: 'இலையின் படத்தை இழுத்து விடவும் அல்லது கோப்பை தேர்வு செய்யவும்',
    supportLabel: 'ஆதரவு வடிவங்கள்: JPG, JPEG, PNG | தானியங்கி கவனம் மதிப்பீடு',
    selectSample: 'மாதிரி இலையை தேர்வு செய்க:',
    sampleBlight: 'தக்காளி இலை (ஆரம்பக்கால கருகல் நோய்)',
    sampleHealthy: 'தக்காளி இலை (ஆரோக்கியமானது)',
    sampleWeed: 'களை புல் (தேவையற்ற செடி)',
    diagnosticsTitle: 'நியூரல் இமேஜ் பகுப்பாய்வு கண்டறிதல்',
    imgQuality: 'இமேஜ் தெளிவுத் தரம்',
    lightQuality: 'ஒளி அளவு அளவுத்திருத்தம்',
    leafVisibility: 'இலை தெரிவுநிலை விகிதம்',
    diagReady: 'நோய் கண்டறியும் முறை தயாராக உள்ளது',
    pipelineTitle: 'செயலில் உள்ள AI நோய் கண்டறியும் பாதை',
    reportTitle: 'AI நோய் கண்டறியும் அறிக்கை',
    plantLabel: 'பாதிக்கப்பட்ட பயிர் / தாவரம்',
    diseaseLabel: 'கண்டறியப்பட்ட நோய்',
    confidenceLabel: 'கண்டறிதலின் துல்லியம்',
    severityLabel: 'நோயின் தீவிரத்தன்மை குறியீடு',
    riskLabel: 'நோய் பரவும் அபாயம்',
    progressionLabel: 'நோயின் வளர்ச்சி நிலை',
    heatmapTitle: 'நோய் பரவல் வெப்ப வரைபடம்',
    affectedArea: 'பாதிக்கப்பட்ட பரப்பளவு',
    leafDamage: 'இலை பாதிப்பு மதிப்பீடு',
    spreadPattern: 'நோய் பரவும் விதம்',
    meansTitle: 'இந்த நோயின் பாதிப்பு என்ன?',
    treatmentTitle: 'AI துல்லிய சிகிச்சை திட்டம்',
    severityMeterTitle: 'செயலில் உள்ள தீவிரத்தன்மை அளவுகோல்',
    yieldLoss: 'மதிப்பிடப்பட்ட மகசூல் இழப்பு',
    successRate: 'சிகிச்சை வெற்றிக்கான வாய்ப்பு',
    preventionTitle: 'நீண்டகால தடுப்பு முறைகள்',
    weatherTitle: 'நுண்ணிய காலநிலை நோய் கணிப்பு',
    weatherDesc: 'அதிக ஈரப்பதம் இருந்தால் பூஞ்சை வித்துக்கள் இலையில் வேகமாக பரவக்கூடும்.',
    recoveryTitle: 'சிகிச்சை முன்னேற்ற காலவரிசை',
    productsTitle: 'பரிந்துரைக்கப்படும் இயற்கை பயிர்ப் பாதுகாப்பு பொருட்கள்',
    casesTitle: 'அப்பகுதி விவசாயிகளின் வெற்றி கதைகள்',
    downloadTitle: 'அறிக்கையை ஏற்றுமதி செய்',
    btnPDF: 'PDF ஆரோக்கிய அறிக்கையை பதிவிறக்கு',
    btnShare: 'வேளாண் அதிகாரியிடம் பகிர்க',
    btnSave: 'பயிர் வரலாற்றில் சேமிக்கவும்',
    plantVal: 'தக்காளி (சொலனம் லைகோபெர்சிகம்)',
    diseaseVal: 'ஆரம்பக்கால கருகல் நோய் (ஆல்டர்னேரியா சொலானி)',
    severityVal: 'மிதமான',
    riskVal: 'நடுத்தரம்',
    progressionVal: 'ஆரம்ப நிலை',
    meansVal: 'ஆரம்பக்கால கருகல் நோய் என்பது ஒரு பூஞ்சை நோய் ஆகும். இது இலையில் வட்ட வடிவ பழுப்பு நிற புள்ளிகளாக ஆரம்பிக்கும். சிகிச்சை அளிக்காவிட்டால், இலைகள் உதிர்ந்து மகசூலை 30% வரை குறைத்துவிடும்.',
    step1: 'கீழே உள்ள பாதிக்கப்பட்ட இலைகளை வெட்டி அகற்றவும்.',
    step2: 'பூஞ்சை பரவுவதை தடுக்க தாமிர பூஞ்சைக்கொல்லி தெளிக்கவும்.',
    step3: 'சொட்டு நீர் பாசனத்தை பயன்படுத்தவும்; இலைகளில் தண்ணீர் தெளிப்பதைத் தவிர்க்கவும்.',
    step4: 'ஒவ்வொரு 3 நாட்களுக்கும் வயலில் பயிரை கண்காணிக்கவும்.',
    prev1: 'காற்று சீராக வீச பயிர்களுக்கு இடையே போதிய இடைவெளி விடவும்.',
    prev2: 'இலைகள் உலர ஏதுவாக அதிகாலையில் நீர் பாய்ச்சவும்.',
    prev3: 'மூன்று ஆண்டுகளுக்கு தக்காளி அல்லது உருளைக்கிழங்கு பயிரிட்ட நிலத்தில் மாற்றுப் பயிர் செய்க.',
    prev4: 'அடுத்த முறை நோய் எதிர்ப்புத் திறன் கொண்ட கலப்பின விதைகளைப் பயன்படுத்துக.',
    forecastToday: 'மிதமான அபாயம்',
    forecastTom: 'அதிக அபாயம் (மழை கணிப்பு)',
    forecastWeek: 'குறைந்த அபாயம் (வறண்ட வானிலை)',
    recDay1: 'நோய் பரவல் கட்டுப்படுத்தப்பட்டது.',
    recDay5: 'பூஞ்சைக்கொல்லி பரவலை தடுத்தது.',
    recDay10: 'புதிய ஆரோக்கியமான இலைகள் வளரத் தொடங்கின.',
    recDay15: 'தாவரம் மீண்டும் பழைய ஆரோக்கிய நிலையை அடைந்தது.'
  },
  te: {
    doctorBadge: '🌿 AI ప్లాంట్ డాక్టర్',
    heroTitle: 'పంటలు నాశనం కాకముందే తెగుళ్లను గుర్తించండి',
    heroSub: 'ఆకు ఫోటోను అప్‌లోడ్ చేసి, తక్షణ తెగులు నిర్ధారణ, చికిత్స సిఫార్సులు, తీవ్రత అంచనా మరియు నివారణ మార్గదర్శకాలను పొందండి.',
    uploadZoneTitle: 'భవిష్యత్ పంట వ్యాధి నిర్ధారణ కేంద్రం',
    uploadZoneText: 'ఆకు చిత్రాన్ని ఇక్కడ లాగండి లేదా ఫైల్‌ని ఎంచుకోండి',
    supportLabel: 'మద్దతు ఫార్మాట్లు: JPG, JPEG, PNG | ఆటో ఫోకస్ స్కోర్',
    selectSample: 'నమూనా ఆకును ఎంచుకోండి:',
    sampleBlight: 'టమోటా ఆకు (అగ్రి బ్లైట్ తెగులు అలర్ట్)',
    sampleHealthy: 'టమోటా ఆకు (ఆరోగ్యకరమైనది)',
    sampleWeed: 'కలుపు మొక్క (అనవసరమైన మొక్క)',
    diagnosticsTitle: 'న్యూరల్ ఇమేజ్ విశ్లేషణ నిర్ధారణ',
    imgQuality: 'చిత్రం నాణ్యత స్కోర్',
    lightQuality: 'కాంతి అమరిక రేటింగ్',
    leafVisibility: 'ఆకు స్పష్టత నిష్పత్తి',
    diagReady: 'రోగ నిర్ధారణ పైప్‌లైన్ సిద్ధంగా ఉంది',
    pipelineTitle: 'యాక్టివ్ AI రోగ నిర్ధారణ మార్గం',
    reportTitle: 'AI తెగులు నిర్ధారణ నివేదిక',
    plantLabel: 'లక్ష్య పంట / హోస్ట్ ప్లాంట్',
    diseaseLabel: 'గుర్తించిన తెగులు / వ్యాధి',
    confidenceLabel: 'మోడల్ అంచనా ఖచ్చితత్వం',
    severityLabel: 'తెగులు తీవ్రత సూచిక',
    riskLabel: 'తెగులు వ్యాప్తి చెందే ప్రమాదం',
    progressionLabel: 'తెగులు అభివృద్ధి దశ',
    heatmapTitle: 'వ్యాధి విజువల్ హీట్‌మ్యాప్',
    affectedArea: 'ప్రభావిత ప్రాంతం శాతం',
    leafDamage: 'ఆకు దెబ్బతిన్న రేటింగ్',
    spreadPattern: 'వ్యాప్తి చెందే విధానం',
    meansTitle: 'ఈ వ్యాధి అర్థం ఏమిటి?',
    treatmentTitle: 'AI ఖచ్చితమైన చికిత్స ప్రణాళిక',
    severityMeterTitle: 'యాక్టివ్ తీవ్రత మీటర్',
    yieldLoss: 'అంచనా వేసిన పంట నష్టం',
    successRate: 'చికిత్స విజయవంతమయ్యే రేటు',
    preventionTitle: 'దీర్ఘకాలిక నివారణ వ్యూహం',
    weatherTitle: 'తెగులు సూక్ష్మ వాతావరణ అంచనా',
    weatherDesc: 'గాలిలో తేమ ఎక్కువగా ఉన్నప్పుడు తెగులు బీజాంశాలు ఆకులపై వేగంగా వ్యాప్తి చెందుతాయి.',
    recoveryTitle: 'చికిత్స రికవరీ కాలక్రమం',
    productsTitle: 'సిఫార్సు చేయబడిన బయో-కంట్రోల్ ఉత్పత్తులు',
    casesTitle: 'సమీప రైతుల విజయగాథలు',
    downloadTitle: 'నివేదికను డౌన్‌లోడ్ చేయండి',
    btnPDF: 'PDF ఆరోగ్య నివేదికను డౌన్‌లోడ్ చేయి',
    btnShare: 'వ్యవసాయ అధికారితో భాగస్వామ్యం చేయండి',
    btnSave: 'పంట చరిత్రలో సేవ్ చేయి',
    plantVal: 'టమోటా (సోలనం లైకోపెర్సికం)',
    diseaseVal: 'ప్రారంభ బ్లైట్ (ఆల్టర్నేరియా సోలాని)',
    severityVal: 'మితమైన',
    riskVal: 'మధ్యస్థం',
    progressionVal: 'ప్రారంభ దశ',
    meansVal: 'ప్రారంభ బ్లైట్ ఒక ప్రమాదకరమైన శిలీంద్ర తెగులు. ఇది ఆకులపై గోధుమ రంగు గుండ్రటి వలయాల వంటి మచ్చలతో ప్రారంభమవుతుంది. చికిత్స చేయకపోతే, ఇది ఆకులను రాల్చి పంట దిగుబడిని 30% వరకు తగ్గిస్తుంది.',
    step1: 'కింది భాగంలో సోకిన ఆకులను కత్తిరించి తొలగించండి.',
    step2: 'శిలీంద్రం వ్యాప్తి చెందకుండా రాగి శిలీంద్ర సంహారిణి (కాపర్ ఫంగిసైడ్) స్ప్రే చేయండి.',
    step3: 'డ్రిప్ పద్ధతిలోనే నీరు పెట్టండి; ఆకులపై నీటిని చల్లడం ఆపండి.',
    step4: 'ప్రతి 3 రోజులకు పొలంలో పంటను పర్యవేక్షించండి.',
    prev1: 'గాలి వెలుతురు బాగా తగలడానికి మొక్కల మధ్య దూరం పెంచండి.',
    prev2: 'ఆకులు త్వరగా ఎండిపోవడానికి ఉదయాన్నే నీరు పెట్టండి.',
    prev3: 'మూడేళ్లపాటు టమోటా వేసిన భూమిలో మార్పిడి పంటలు వేయండి.',
    prev4: 'భవిష్యత్తులో తెగుళ్లను తట్టుకునే సంకర జాతి విత్తనాలను వాడండి.',
    forecastToday: 'మధ్యస్థ ప్రమాదం',
    forecastTom: 'అధిక ప్రమాదం (వర్ష సూచన)',
    forecastWeek: 'తక్కువ ప్రమాదం (పొడి వాతావరణం)',
    recDay1: 'తెగులు వ్యాప్తి స్థిరీకరించబడింది.',
    recDay5: 'ఫంగిసైడ్ వ్యాప్తిని అరికట్టింది.',
    recDay10: 'మొక్కలో కొత్త ఆరోగ్యకరమైన ఆకులు మొలకెత్తుతున్నాయి.',
    recDay15: 'మొక్క తిరిగి పాత ఆరోగ్య స్థితికి చేరుకుంది.'
  },
  pb: {
    doctorBadge: '🌿 ਏਆਈ ਪਲਾਂਟ ਡਾਕਟਰ',
    heroTitle: 'ਫਸਲ ਬਰਬਾਦ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬਿਮਾਰੀਆਂ ਦਾ ਪਤਾ ਲਗਾਓ',
    heroSub: 'ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ ਅਤੇ ਤੁਰੰਤ ਬਿਮਾਰੀ ਦਾ ਨਿਦਾਨ, ਇਲਾਜ ਦੀਆਂ ਸਿਫ਼ਾਰਸ਼ਾਂ, ਗੰਭੀਰਤਾ ਦਾ ਮੁਲਾਂਕਣ ਅਤੇ ਬਚਾਅ ਦੇ ਤਰੀਕੇ ਪ੍ਰਾਪਤ ਕਰੋ।',
    uploadZoneTitle: 'ਭਵਿੱਖਮੁਖੀ ਫਸਲ ਨਿਦਾਨ ਕੇਂਦਰ',
    uploadZoneText: 'ਪੱਤੇ ਦੀ ਫੋਟੋ ਡਰੈਗ ਕਰੋ ਜਾਂ ਫਾਈਲ ਸਿਲੈਕਟ ਕਰੋ',
    supportLabel: 'ਸਮਰਥਿਤ ਫਾਰਮੈਟ: JPG, JPEG, PNG | ਆਟੋ ਫੋਕਸ ਸਕੋਰਿੰਗ',
    selectSample: 'ਟੈਸਟ ਲਈ ਪੱਤੇ ਦਾ ਨਮੂਨਾ ਚੁਣੋ:',
    sampleBlight: 'ਟਮਾਟਰ ਪੱਤਾ (ਅਗੇਤਾ ਝੁਲਸਾ ਰੋਗ)',
    sampleHealthy: 'ਟਮਾਟਰ ਪੱਤੀ (ਸਿਹਤਮੰਦ ਅਤੇ ਮਜ਼ਬੂਤ)',
    sampleWeed: 'ਨਦੀਨ ਬੂਟੀ (ਅਣਚਾਹੀ ਬੂਟੀ)',
    diagnosticsTitle: 'ਨਿਊਰਲ ਚਿੱਤਰ ਵਿਸ਼ਲੇਸ਼ਣ ਡਾਇਗਨੌਸਟਿਕਸ',
    imgQuality: 'ਚਿੱਤਰ ਫੋਕਸ ਗੁਣਵੱਤਾ',
    lightQuality: 'ਲਾਈਟਿੰਗ ਕੈਲੀਬ੍ਰੇਸ਼ਨ',
    leafVisibility: 'ਪੱਤਾ ਦਿੱਖ ਅਨੁਪਾਤ',
    diagReady: 'ਨਿਦਾਨ ਪਾਈਪਲਾਈਨ ਤਿਆਰ ਹੈ',
    pipelineTitle: 'ਸਰਗਰਮ ਏਆਈ ਨਿਦਾਨ ਪਾਈਪਲਾਈਨ',
    reportTitle: 'ਏਆਈ ਬਿਮਾਰੀ ਨਿਦਾਨ ਰਿਪੋਰਟ',
    plantLabel: 'ਨਿਸ਼ਾਨਾ ਫਸਲ / ਪੌਦਾ',
    diseaseLabel: 'ਲੱਭਿਆ ਗਿਆ ਰੋਗ',
    confidenceLabel: 'ਮਾਡਲ ਭਵਿੱਖਬਾਣੀ ਸ਼ੁੱਧਤਾ',
    severityLabel: 'ਗੰਭੀਰਤਾ ਸੂਚਕਾਂਕ',
    riskLabel: 'ਬਿਮਾਰੀ ਫੈਲਣ ਦਾ ਖਤਰਾ',
    progressionLabel: 'ਬਿਮਾਰੀ ਦੇ ਵਾਧੇ ਦਾ ਪੜਾਅ',
    heatmapTitle: 'ਬਿਮਾਰੀ ਵਿਜ਼ੂਅਲ ਹੀਟਮੈਪ',
    affectedArea: 'ਪ੍ਰਭਾਵਿਤ ਖੇਤਰ ਪ੍ਰਤੀਸ਼ਤ',
    leafDamage: 'ਪੱਤੇ ਦਾ ਨੁਕਸਾਨ ਰੇਟਿੰਗ',
    spreadPattern: 'ਫੈਲਣ ਦਾ ਪੈਟਰਨ',
    meansTitle: 'ਇਸ ਬਿਮਾਰੀ ਦਾ ਕੀ ਅਰਥ ਹੈ?',
    treatmentTitle: 'ਏਆਈ ਸਟੀਕ ਇਲਾਜ ਯੋਜਨਾ',
    severityMeterTitle: 'ਸਰਗਰਮ ਗੰਭੀਰਤਾ ਮੀਟਰ',
    yieldLoss: 'ਅਨੁਮਾਨਿਤ ਫਸਲ ਨੁਕਸਾਨ',
    successRate: 'ਇਲਾਜ ਦੀ ਸਫਲਤਾ ਦਰ',
    preventionTitle: 'ਲੰਬੇ ਸਮੇਂ ਦੀ ਰੋਕਥਾਮ ਰਣਨੀਤੀ',
    weatherTitle: 'ਬਿਮਾਰੀ ਮਾਈਕ੍ਰੋਕਲੀਮੇਟ ਪੂਰਵ-ਅਨੁਮਾਨ',
    weatherDesc: 'ਹਵਾ ਵਿਚ ਜ਼ਿਆਦਾ ਨਮੀ ਹੋਣ ਕਾਰਨ ਉੱਲੀ ਦੇ ਬੀਜਾਣੂ ਪੱਤਿਆਂ ਉੱਤੇ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੇ ਹਨ।',
    recoveryTitle: 'ਇਲਾਜ ਸੁਧਾਰ ਦੀ ਸਮਾਂਰੇਖਾ',
    productsTitle: 'ਸਿਫਾਰਸ਼ ਕੀਤੇ ਜੈਵਿਕ ਉਤਪਾਦ',
    casesTitle: 'ਆਸ ਪਾਸ ਦੇ ਕਿਸਾਨਾਂ ਦੀਆਂ ਸਫਲਤਾ ਦੀਆਂ ਕਹਾਣੀਆਂ',
    downloadTitle: 'ਸਿਹਤ ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ',
    btnPDF: 'PDF ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ',
    btnShare: 'ਖੇਤੀਬਾੜੀ ਅਫਸਰ ਨਾਲ ਸਾਂਝਾ ਕਰੋ',
    btnSave: 'ਫਸਲ ਇਤਿਹਾਸ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਕਰੋ',
    plantVal: 'ਟਮਾਟਰ (ਸੋਲਨਮ ਲਾਇਕੋਪਰਸਿਕਮ)',
    diseaseVal: 'ਅਗੇਤਾ ਝੁਲਸਾ (ਅਲਟਰਨੇਰੀਆ ਸੋਲਾਨੀ)',
    severityVal: 'ਮੱਧਮ',
    riskVal: 'ਮੱਧਮ',
    progressionVal: 'ਸ਼ੁਰੂਆਤੀ ਪੜਾਅ',
    meansVal: 'ਅਗੇਤਾ ਝੁਲਸਾ ਇੱਕ ਉੱਲੀ (ਫੰਗਸ) ਜਨਿਤ ਰੋਗ ਹੈ। ਇਹ ਪੱਤਿਆਂ ਉੱਤੇ ਭੂਰੇ ਰੰਗ ਦੇ ਗੋਲ ਛੱਲੇਦਾਰ ਧੱਬਿਆਂ ਦੇ ਰੂਪ ਵਿੱਚ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਜੇਕਰ ਇਲਾਜ ਨਾ ਕੀਤਾ ਜਾਵੇ, ਤਾਂ ਇਹ ਪੱਤੇ ਝਾੜ ਦਿੰਦਾ ਹੈ ਅਤੇ ਝਾੜ ਨੂੰ 30% ਤੱਕ ਘਟਾ ਦਿੰਦਾ ਹੈ।',
    step1: 'ਸਭ ਤੋਂ ਹੇਠਲੇ ਸੰਕਰਮਿਤ ਪੱਤਿਆਂ ਨੂੰ ਕੱਟ ਕੇ ਹਟਾ ਦਿਓ।',
    step2: 'ਉੱਲੀ ਨੂੰ ਫੈਲਣ ਤੋਂ ਰੋਕਣ ਲਈ ਤਾਂਬਾ ਉੱਲੀਨਾਸ਼ਕ (ਕਾਪਰ ਫੰਗੀਸਾਈਡ) ਦਾ ਛਿੜਕਾਅ ਕਰੋ।',
    step3: 'ਸਿੰਚਾਈ ਲਈ ਤੁਪਕਾ (ਡ੍ਰਿਪ) ਵਿਧੀ ਅਪਣਾਓ; ਪੱਤਿਆਂ ਉੱਤੇ ਪਾਣੀ ਛਿੜਕਣ ਤੋਂ ਬਚੋ।',
    step4: 'ਹਰ 72 ਘੰਟਿਆਂ ਬਾਅਦ ਖੇਤ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ।'
  },
  gu: {
    doctorBadge: '🌿 AI પ્લાન્ટ ડોક્ટર',
    heroTitle: 'પાક નષ્ટ થાય તે પહેલાં રોગો શોધો',
    heroSub: 'પર્ણની તસવીર અપલોડ કરો અને ત્વરિત રોગ નિદાન, સારવારની ભલામણો, તીવ્રતા આકારણી અને નિવારણ વ્યૂહરચનાઓ મેળવો.',
    uploadZoneTitle: 'ભવિષ્યવાદી પાક નિદાન કેન્દ્ર',
    uploadZoneText: 'પર્ણની છબી ખેંચો અથવા ફાઇલ પસંદ કરવા ક્લિક કરો',
    supportLabel: 'સમર્થિત ફોર્મેટ: JPG, JPEG, PNG | ઓટો ફોકસ સ્કોર',
    selectSample: 'પર્ણનો પ્રદર્શન નમૂનો પસંદ કરો:',
    sampleBlight: 'ટોમેટો પર્ણ (આગોતરો સુકારો રોગ એલર્ટ)',
    sampleHealthy: 'ટોમેટો પર્ણ (તંદુરસ્ત અને સશક્ત)',
    sampleWeed: 'ખેતરનું નીંદણ (અનિચ્છનીય છોડ)',
    diagnosticsTitle: 'ન્યુરલ ઇમેજ વિશ્લેષણ ડાયગ્નોસ્ટિક્સ',
    imgQuality: 'છબી ફોકસ ગુણવત્તા',
    lightQuality: 'પ્રકાશ કેલિબ્રેશન રેટિંગ',
    leafVisibility: 'પર્ણ દૃશ્યતા ગુણોત્તર',
    diagReady: 'નિદાન પાઇપલાઇન તૈયાર છે',
    pipelineTitle: 'સક્રિય AI નિદાન પાઇપલાઇન',
    reportTitle: 'AI રોગ નિદાન અહેવાલ',
    plantLabel: 'લક્ષ્ય પાક / છોડ',
    diseaseLabel: 'શોધાયેલ રોગ / પેથોલોજી',
    confidenceLabel: 'મોડેલ ચોકસાઈ દર',
    severityLabel: 'તીવ્રતા સૂચકાંક',
    riskLabel: 'રોગ ફેલાવવાનું જોખમ',
    progressionLabel: 'રોગ પ્રગતિ તબક્કો',
    heatmapTitle: 'રોગ વિઝ્યુઅલ હીટમેપ',
    affectedArea: 'અસરગ્રસ્ત વિસ્તાર ટકાવારી',
    leafDamage: 'પર્ણ નુકસાન રેટિંગ',
    spreadPattern: 'રોગ ફેલાવાની પેટર્ન',
    meansTitle: 'આ રોગનો અર્થ શું થાય છે?',
    treatmentTitle: 'AI સચોટ સારવાર યોજના',
    severityMeterTitle: 'સક્રિય તીવ્રતા ગેજ',
    yieldLoss: 'અંદાજિત પાક નુકસાન',
    successRate: 'સારવાર સફળતા દર',
    preventionTitle: 'લાંબાગાળાની નિવારણ વ્યૂહરચના',
    weatherTitle: 'રોગ સૂક્ષ્મ આબોહવા પૂર્વાનુમાન',
    weatherDesc: 'હવામાં વધુ ભેજ હોવાને કારણે ફૂગના બીજણ પર્ણો પર ઝડપથી ફેલાય છે.',
    recoveryTitle: 'સારવાર સુધારણા સમયરેખા',
    productsTitle: 'ભલામણ કરેલ જૈવિક ઉત્પાદનો',
    casesTitle: 'નજીકના ખેડૂતોની સફળતાની વાર્તાઓ',
    downloadTitle: 'આરોગ્ય અહેવાલ નિકાસ',
    btnPDF: 'PDF અહેવાલ ડાઉનલોડ કરો',
    btnShare: 'કૃષિ અધિકારી સાથે શેર કરો',
    btnSave: 'પાક ઇતિહાસમાં સાચવો',
    plantVal: 'ટોમેટો (સોલેનમ લાયકોપર્સિકમ)',
    diseaseVal: 'આગોતરો સુકારો (અલ્ટરનેરિયા સોલાની)',
    severityVal: 'મધ્યમ',
    riskVal: 'મધ્યમ',
    progressionVal: 'પ્રારંભિક તબક્કો',
    meansVal: 'આગોતરો સુકારો એક ફૂગજન્ય રોગ છે. તે પાંદડા પર ગોળાકાર કથ્થઈ રંગના વલયાકાર ડાઘા તરીકે શરૂ થાય છે. સારવાર ન કરવાથી પાંદડા ખરી જાય છે અને પાકનું ઉત્પાદન 30% સુધી ઘટી શકે છે.',
    step1: 'સૌથી નીચેની સંક્રમિત પાંદડીઓ કાપીને દૂર કરો.',
    step2: 'ફૂગનો ફેલાવો અટકાવવા કોપર ફૂગનાશકનો છંટકાવ કરો.',
    step3: 'ટપક પદ્ધતિથી સિંચાઈ કરો; પાંદડા પર પાણી છાંટવાનું ટાળો.',
    step4: 'દર 3 દિવસે ખેતરનું નિરીક્ષણ કરો.'
  }
};
function WeedDetectionReport({ data }) {
  const detection = data.detection;
  const bbox = detection?.bbox;
  const roverFields = [
    ['Target classification', `${detection?.class_name ?? 'weed'} (class ${detection?.class_id ?? 1})`],
    ['Confidence score', `${data.prediction.confidence.toFixed(2)}%`],
    ['Bounding box (px)', `(${bbox?.x_min ?? 0}, ${bbox?.y_min ?? 0}) → (${bbox?.x_max ?? 0}, ${bbox?.y_max ?? 0})`],
    ['Frame dimensions', `${detection?.frame?.width ?? 0} × ${detection?.frame?.height ?? 0} px`],
  ];
  const farmerFields = [
    ['Weeds detected', detection?.detection_count ?? 0],
    ['Crops detected', detection?.crop_count ?? 0],
    ['Intervention status', detection?.intervention_status ?? 'Manual intervention required'],
    ['Zone / location', detection?.zone ?? 'Not available'],
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="rounded-2xl border border-yellow-500/20 bg-[#111827]/60 p-6 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-yellow-300">Rover vision result</span>
            <h2 className="mt-1 text-2xl font-black tracking-wide text-[#F9FAFB]">Weed Detection Report</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
              The preview above is the annotated output from the crop/weed YOLO model. Its rectangle marks the object detected as a weed.
            </p>
          </div>
          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-300">WEED DETECTED</span>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {roverFields.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">{label}</span>
              <span className="mt-1.5 block break-words text-sm font-bold text-[#F9FAFB]">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-white/[0.06] bg-[#111827]/40 p-6 shadow-xl lg:col-span-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">Farmer monitoring</span>
          <h3 className="mt-1 text-lg font-bold text-[#F9FAFB]">Field action summary</h3>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {farmerFields.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">{label}</span>
                <span className="mt-1.5 block text-sm font-bold text-[#F9FAFB]">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <aside className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-6 lg:col-span-2">
          <FiInfo className="text-xl text-cyan-300" />
          <h3 className="mt-3 text-base font-bold text-[#F9FAFB]">Model scope</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
            This model identifies only <strong className="text-[#F9FAFB]">crop</strong> and <strong className="text-[#F9FAFB]">weed</strong>. It does not identify weed species, diagnose disease, estimate yield loss, or select a herbicide.
          </p>
        </aside>
      </div>
    </motion.section>
  );
}

export default function DiseaseDetection() {
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

  // Sync language with global LanguageSwitcher
  useEffect(() => {
    const handleLangChange = () => {
      setLanguage(localStorage.getItem('language') || 'en');
    };
    window.addEventListener('languageChanged', handleLangChange);
    return () => window.removeEventListener('languageChanged', handleLangChange);
  }, []);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  
  // Real API integration states
  const [apiData, setApiData] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  // Simulation config
  const [simulationMode, setSimulationMode] = useState('diseased'); // 'diseased' or 'healthy'
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisStepIndex, setAnalysisStepIndex] = useState(-1);
  const [showReport, setShowReport] = useState(false);
  
  // Heuristic diagnostic scores (generated on upload)
  const [diagnostics, setDiagnostics] = useState({
    focus: 94,
    lighting: 91,
    visibility: 95
  });

  const activeTrans = useMemo(() => {
    // Falls back to English if target translation doesn't exist
    return {
      ...TRANSLATIONS.en,
      ...TRANSLATIONS[language]
    };
  }, [language]);

  const isWeedDetection = apiData?.prediction?.disease_class?.toLowerCase() === 'weed';

  // Image analysis API caller
  const triggerAnalysis = async (file, mockClass = null) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setAnalysisStepIndex(0);
    setShowReport(false);
    setIsFetching(true);
    setApiData(null);
    setApiError(null);

    const formData = new FormData();
    if (mockClass) {
      formData.append('mock_class', mockClass);
      formData.append('analysis_type', mockClass === 'weed' ? 'weed' : 'disease');
    } else if (file) {
      formData.append('image', file);
      // Determine what to run based on current selected simulationMode
      formData.append('analysis_type', simulationMode === 'weed' ? 'weed' : 'disease');
    }

    try {
      const res = await fetch('http://127.0.0.1:5000/api/predict-disease', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: 'Server down or network error.' }));
        throw new Error(errData.error || `HTTP error ${res.status}`);
      }

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Server classification unsuccessful.');
      }

      setApiData(data);
      if (data.annotated_image_url) {
        setPreviewUrl(data.annotated_image_url);
      }
      
      // Determine simulation mode based on raw predicted class name
      if (data.prediction.disease_class.toLowerCase() === 'weed') {
        setSimulationMode('weed');
      } else if (data.prediction.disease_class.toLowerCase().includes('healthy')) {
        setSimulationMode('healthy');
      } else {
        setSimulationMode('diseased');
      }
    } catch (err) {
      console.error("Pathology analysis failed:", err);
      setApiError(err.message || "Unable to contact the diagnostics server.");
    } finally {
      setIsFetching(false);
    }
  };

  // Helper function to read file as base64 for PDF generation
  const getBase64FromFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  // Helper function to fetch external image as base64 for PDF generation
  const getBase64Image = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/jpeg'));
      };
      img.onerror = (error) => reject(error);
      img.src = url;
    });
  };

  // Handle local mock selection for demo
  const handleLoadSample = (mode) => {
    setSimulationMode(mode);
    setDiagnostics({
      focus: Math.floor(Math.random() * 10) + 88,
      lighting: Math.floor(Math.random() * 12) + 85,
      visibility: Math.floor(Math.random() * 8) + 90
    });

    if (mode === 'diseased') {
      setPreviewUrl('https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80');
      triggerAnalysis(null, 'Tomato_Early_blight');
    } else if (mode === 'healthy') {
      setPreviewUrl('https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=600&q=80');
      triggerAnalysis(null, 'Tomato_healthy');
    } else if (mode === 'weed') {
      setPreviewUrl('/weed-detection-demo.jpg');
      triggerAnalysis(null, 'weed');
    }
  };

  // File Uploader handling
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setDiagnostics({
        focus: Math.floor(Math.random() * 10) + 88,
        lighting: Math.floor(Math.random() * 12) + 85,
        visibility: Math.floor(Math.random() * 8) + 90
      });
      triggerAnalysis(file);
    }
  };

  // Drag & Drop handling
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setDiagnostics({
        focus: Math.floor(Math.random() * 10) + 88,
        lighting: Math.floor(Math.random() * 12) + 85,
        visibility: Math.floor(Math.random() * 8) + 90
      });
      triggerAnalysis(file);
    }
  };

  // Pipeline execution animation loop
  const pipelineSteps = [
    activeTrans.stepImageUpload || 'Image Upload',
    activeTrans.stepPreprocessing || 'Preprocessing',
    activeTrans.stepFeatureExtraction || 'Feature Extraction',
    activeTrans.stepDiseaseDetection || 'Disease Detection',
    activeTrans.stepConfidenceAnalysis || 'Confidence Analysis',
    activeTrans.stepTreatmentGeneration || 'Treatment Generation'
  ];

  useEffect(() => {
    if (!isAnalyzing) return;

    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        // Hold progress at 98% if we are still waiting for the API to resolve
        if (prev >= 98 && isFetching) {
          return 98;
        }

        // If there was an error in API, stop analyzing and show alert
        if (prev >= 98 && apiError) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setShowReport(false);
          return 98;
        }

        const next = prev + 2;
        
        // Map progress range to pipeline steps indices
        const step = Math.floor((next / 100) * pipelineSteps.length);
        setAnalysisStepIndex(Math.min(step, pipelineSteps.length - 1));

        if (next >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setShowReport(true);
          return 100;
        }
        return next;
      });
    }, 70); // Full process takes about 3.5 seconds

    return () => clearInterval(interval);
  }, [isAnalyzing, isFetching, apiError]);

  // jsPDF report generator
  const generatePDFReport = async () => {
    if (!apiData) return;
    try {
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const { prediction, report } = apiData;

      // Color Palette matching the futuristic green theme
      const primaryColor = [34, 197, 94];   // #22C55E
      const textColor = [31, 41, 55];       // #1F2937
      const grayColor = [156, 163, 175];    // #9CA3AF

      // Helper to draw a section header
      const drawSectionHeader = (title, y) => {
        doc.setFillColor(...primaryColor);
        doc.rect(15, y, 4, 6, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.setTextColor(31, 41, 55);
        doc.text(title, 22, y + 5);
        
        doc.setDrawColor(243, 244, 246);
        doc.line(15, y + 8, 195, y + 8);
      };

      // PAGE 1: HEADER & DIAGNOSTICS REPORT & IMAGE
      
      // Top header banner
      doc.setFillColor(3, 7, 18); // Dark background #030712
      doc.rect(0, 0, 210, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text("AGRO AI PATHOLOGY LABS", 15, 18);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...primaryColor);
      doc.text("NEURAL CROP HEALTH DIAGNOSTIC SYSTEMS", 15, 25);
      
      doc.setTextColor(156, 163, 175);
      doc.setFontSize(8);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 150, 18);
      doc.text("System ID: ENetB0-V1-Local", 150, 23);

      // Section 1: Summary Info
      let y = 50;
      drawSectionHeader("Neural Analysis Summary", y);
      
      y += 15;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(55, 65, 81);
      
      // Left Column details
      doc.text(`Target Host Crop:`, 15, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`${report.crop}`, 55, y);
      
      y += 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`Diagnosed Pathology:`, 15, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(report.severity === 'None' ? 34 : 220, report.severity === 'None' ? 197 : 38, report.severity === 'None' ? 94 : 38);
      doc.text(`${prediction.disease}`, 55, y);
      doc.setTextColor(55, 65, 81);
      
      y += 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`Model Confidence:`, 15, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`${prediction.confidence.toFixed(2)}%`, 55, y);
      
      // Right Column details (x = 110)
      let ry = y - 16;
      doc.setFont('helvetica', 'bold');
      doc.text(`Severity Level:`, 110, ry);
      doc.setFont('helvetica', 'normal');
      doc.text(`${report.severity}`, 145, ry);
      
      ry += 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`Spreading Risk:`, 110, ry);
      doc.setFont('helvetica', 'normal');
      doc.text(`${report.spread_risk}`, 145, ry);
      
      ry += 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`Progression Stage:`, 110, ry);
      doc.setFont('helvetica', 'normal');
      doc.text(`${report.disease_stage}`, 145, ry);

      y += 12;
      drawSectionHeader("Diagnosed Leaf Specimen", y);
      
      y += 15;
      
      // Try to load leaf image
      let imgAdded = false;
      if (selectedFile) {
        try {
          const base64 = await getBase64FromFile(selectedFile);
          doc.addImage(base64, 'JPEG', 15, y, 70, 70);
          imgAdded = true;
        } catch (err) {
          console.error("Error drawing uploaded image to PDF:", err);
        }
      } else if (previewUrl) {
        try {
          const base64 = await getBase64Image(previewUrl);
          doc.addImage(base64, 'JPEG', 15, y, 70, 70);
          imgAdded = true;
        } catch (err) {
          console.error("Error drawing sample image to PDF:", err);
        }
      }
      
      // Description side panel (next to image)
      const descX = imgAdded ? 95 : 15;
      const descW = imgAdded ? 100 : 180;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(31, 41, 55);
      doc.text("What This Condition Means:", descX, y + 4);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(75, 85, 99);
      const splitDesc = doc.splitTextToSize(report.description, descW);
      doc.text(splitDesc, descX, y + 12);
      
      // Projected yield loss alert
      doc.setFillColor(254, 243, 199); // #FEF3C7
      doc.rect(descX, y + 45, descW, 15, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(180, 83, 9);
      doc.text(`Projected Crop Yield Impact: ${report.yield_loss}`, descX + 5, y + 54);

      // Page Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...grayColor);
      doc.text("Page 1 of 2 - Agro AI Automated Pathology Diagnosis System", 15, 285);
      
      // PAGE 2: DIAGNOSTICS DETAILS & INTERVENTIONS
      doc.addPage();
      
      // Top narrow banner
      doc.setFillColor(3, 7, 18);
      doc.rect(0, 0, 210, 15, 'F');
      
      y = 25;
      drawSectionHeader("Foliar Pathology Symptoms", y);
      
      y += 14;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(55, 65, 81);
      report.symptoms.forEach((symp) => {
        doc.text(`• ${symp}`, 20, y);
        y += 6;
      });
      
      y += 8;
      const treatmentHeader = report.severity === 'None' ? "Health Maintenance Recommendations" : "AI Precision Treatment Plan";
      drawSectionHeader(treatmentHeader, y);
      
      y += 14;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(55, 65, 81);
      report.treatment_steps.forEach((step, idx) => {
        const stepNum = `Step ${idx + 1}: `;
        doc.setFont('helvetica', 'bold');
        doc.text(stepNum, 20, y);
        doc.setFont('helvetica', 'normal');
        const offset = doc.getTextWidth(stepNum);
        doc.text(step, 20 + offset, y);
        y += 7;
      });
      
      y += 8;
      drawSectionHeader("Long-Term Prevention Strategy", y);
      
      y += 14;
      report.prevention_steps.forEach((prev, idx) => {
        doc.setFont('helvetica', 'bold');
        const prevPrefix = `Rule ${idx + 1}: `;
        doc.text(prevPrefix, 20, y);
        doc.setFont('helvetica', 'normal');
        const offset = doc.getTextWidth(prevPrefix);
        doc.text(prev, 20 + offset, y);
        y += 7;
      });
      
      if (report.severity !== 'None') {
        y += 8;
        drawSectionHeader("Intervention Recovery Timeline", y);
        
        y += 14;
        report.recovery_timeline.forEach((rec) => {
          doc.text(`• ${rec}`, 20, y);
          y += 6;
        });
      }

      // Page Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...grayColor);
      doc.text("Page 2 of 2 - Agro AI Automated Pathology Diagnosis System", 15, 285);
      
      const docName = `agro_ai_report_${report.crop.replace(/\s+/g, '_').toLowerCase()}_${prediction.disease.replace(/\s+/g, '_').toLowerCase()}.pdf`;
      doc.save(docName);
      triggerExportAlert("PDF Health Report downloaded successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      triggerExportAlert("Failed to generate PDF Health Report.");
    }
  };

  // Mock export action alerts
  const [exportMessage, setExportMessage] = useState(null);
  const triggerExportAlert = (msg) => {
    setExportMessage(msg);
    setTimeout(() => setExportMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-[#F9FAFB] relative overflow-x-hidden font-sans pb-20 selection:bg-[#22C55E]/30 selection:text-white">
      {/* Background radial glows & grids */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.05)_0%,transparent_60%),radial-gradient(ellipse_at_bottom,rgba(239,68,68,0.03)_0%,transparent_75%)] pointer-events-none" />
      <GridOverlay />
      <GlowingParticles />


      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 mt-8 relative z-10">

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1 — HERO
            ═══════════════════════════════════════════════════════════════ */}
        <section className="mb-12 relative">
          <div className="w-full rounded-3xl border border-white/[0.06] bg-gradient-to-br from-[#111827]/60 to-[#030712]/60 backdrop-blur-xl p-8 relative overflow-hidden shadow-2xl">
            {/* Absolute blur graphics */}
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#22C55E]/5 blur-[70px]" />
            
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column Content */}
              <div className="lg:col-span-8 space-y-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-bold uppercase tracking-wider">
                  <HiOutlineSparkles className="text-sm" /> {activeTrans.doctorBadge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9FAFB] tracking-tight leading-[1.15]">
                  {activeTrans.heroTitle}
                </h1>
                
                <p className="text-sm sm:text-base text-[#9CA3AF] max-w-2xl leading-relaxed">
                  {activeTrans.heroSub}
                </p>

                {/* Accuracy Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4">
                  {[
                    { label: activeTrans.accuracyStat || 'Detection Accuracy', value: '96.4%', border: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' },
                    { label: activeTrans.trainedStat || 'Plant Images Trained', value: '50,000+', border: 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400' },
                    { label: activeTrans.classesStat || 'Disease Classes', value: '25+', border: 'border-purple-500/20 bg-purple-500/5 text-purple-400' }
                  ].map((stat, i) => (
                    <div key={i} className={`p-3.5 rounded-xl border flex flex-col justify-between ${stat.border}`}>
                      <span className="text-[10px] text-[#9CA3AF] uppercase block font-mono tracking-wider">{stat.label}</span>
                      <span className="text-xl sm:text-2xl font-black block mt-1 tracking-tight">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column Illustration */}
              <div className="lg:col-span-4 flex items-center justify-center relative">
                {/* Float-animated plant vector container */}
                <motion.div
                  className="w-48 h-48 sm:w-64 sm:h-64 relative flex items-center justify-center bg-[#111827]/40 border border-white/10 rounded-2xl shadow-inner overflow-hidden"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* Subtle circular scanner grids */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-40 h-40 rounded-full border border-[#22C55E]" />
                    <div className="w-24 h-24 rounded-full border border-[#06B6D4] absolute" />
                  </div>

                  <svg width="120" height="120" viewBox="0 0 64 64" className="text-[#22C55E]">
                    <path d="M32,60 C32,60 12,38 12,24 C12,12 21,8 32,8 C43,8 52,12 52,24 C52,38 32,60 32,60 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M32,8 L32,60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Organic leaf veins */}
                    <path d="M32,20 C38,16 44,18 48,24" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M32,30 C38,28 42,32 46,38" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M32,20 C26,16 20,18 16,24" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M32,30 C26,28 22,32 18,38" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  
                  {/* Horizontal scanner bar */}
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#22C55E] to-transparent shadow-[0_0_10px_rgba(34,197,94,0.8)] z-10"
                    animate={{ top: ['5%', '95%', '5%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2 — UPLOAD CENTER
            ═══════════════════════════════════════════════════════════════ */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Upload Box (Main Focus) */}
            <div className="lg:col-span-7">
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#F9FAFB] mb-1">{activeTrans.uploadZoneTitle}</h2>
                  <p className="text-xs text-[#9CA3AF] mb-5">{activeTrans.supportLabel}</p>
                  
                  {/* Demo Leaf Choosers */}
                  <div className="mb-5 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                    <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider mb-2">{activeTrans.selectSample}</span>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        onClick={() => handleLoadSample('weed')}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                          previewUrl && simulationMode === 'weed' && !isAnalyzing
                            ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.1)]'
                            : 'bg-white/5 border-white/10 text-[#9CA3AF] hover:bg-white/10'
                        }`}
                      >
                        🟡 {activeTrans.sampleWeed || 'Farm Weed (Unwanted Plant)'}
                      </button>
                      <button
                        onClick={() => handleLoadSample('diseased')}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                          previewUrl && simulationMode === 'diseased' && !isAnalyzing
                            ? 'bg-red-500/20 border-red-500/40 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
                            : 'bg-white/5 border-white/10 text-[#9CA3AF] hover:bg-white/10'
                        }`}
                      >
                        🔴 {activeTrans.sampleBlight}
                      </button>
                      <button
                        onClick={() => handleLoadSample('healthy')}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                          previewUrl && simulationMode === 'healthy' && !isAnalyzing
                            ? 'bg-green-500/20 border-green-500/40 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.1)]'
                            : 'bg-white/5 border-white/10 text-[#9CA3AF] hover:bg-white/10'
                        }`}
                      >
                        🟢 {activeTrans.sampleHealthy}
                      </button>
                    </div>
                  </div>

                  {/* Drag and Drop Container */}
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="w-full h-56 rounded-xl border border-dashed border-white/15 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex flex-col items-center justify-center relative group overflow-hidden"
                  >
                    {/* Animated Border */}
                    <div className="absolute inset-0 border border-[#22C55E]/0 group-hover:border-[#22C55E]/20 transition-all duration-500 pointer-events-none" />

                    <div className="flex flex-col items-center pointer-events-none text-center px-4">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
                        <FiUpload className="text-[#22C55E] text-xl" />
                      </div>
                      <span className="text-sm font-semibold text-[#F9FAFB] block">{activeTrans.uploadZoneText}</span>
                      <span className="text-[10px] text-[#9CA3AF] mt-1.5 block">{activeTrans.dragOrSelect || 'Drag Leaf PNG/JPG or Select File'}</span>
                    </div>

                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Direct Upload Info and Quality Scanner */}
                {previewUrl && (
                  <div className="mt-6 pt-5 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01]">
                      <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.imgQuality}</span>
                      <span className="text-base font-extrabold text-[#F9FAFB] mt-1 block">{diagnostics.focus}%</span>
                    </div>
                    <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01]">
                      <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.lightQuality}</span>
                      <span className="text-base font-extrabold text-[#F9FAFB] mt-1 block">{diagnostics.lighting}%</span>
                    </div>
                    <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01]">
                      <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.leafVisibility}</span>
                      <span className="text-base font-extrabold text-[#F9FAFB] mt-1 block">{diagnostics.visibility}%</span>
                    </div>
                    <div className="p-3.5 rounded-xl border border-[#22C55E]/20 bg-[#22C55E]/5 text-[#22C55E]">
                      <span className="text-[10px] text-[#22C55E] block font-mono uppercase tracking-wider">{activeTrans.diagReady}</span>
                      <span className="text-base font-extrabold mt-1 flex items-center gap-1">
                        <FiCheckCircle className="text-sm" /> 100%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Visual Preview / Heatmap Container */}
            <div className="lg:col-span-5">
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl h-full flex flex-col justify-between">
                <div>
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">
                    {isWeedDetection ? 'YOLO model output' : activeTrans.foliarDiagnosticsMap}
                  </span>
                  <h2 className="text-lg font-bold text-[#F9FAFB] mb-4">
                    {isWeedDetection ? 'Weed detection preview' : activeTrans.heatmapTitle}
                  </h2>
                  
                  {previewUrl ? (
                    <div className="relative w-full h-64 rounded-xl border border-white/10 bg-black/40 overflow-hidden flex items-center justify-center">
                      <img
                        src={previewUrl}
                        alt="Leaf Diagnosis Preview"
                        className="max-h-full max-w-full object-contain"
                      />

                      {/* The weed sample is already the model's annotated output. */}
                      {showReport && !isWeedDetection && (
                        <div className="absolute inset-0 pointer-events-none">
                          {simulationMode === 'diseased' ? (
                            // Diseased early blight hotspots
                            <svg className="w-full h-full absolute inset-0">
                              <defs>
                                <radialGradient id="blightHotspot" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="rgba(239, 68, 68, 0.7)" />
                                  <stop offset="70%" stopColor="rgba(239, 68, 68, 0.3)" />
                                  <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
                                </radialGradient>
                              </defs>
                              {/* Glowing spot overlays with keyframe pulse */}
                              <g className="animate-pulse" style={{ animationDuration: '3s' }}>
                                <circle cx="35%" cy="40%" r="28" fill="url(#blightHotspot)" className="filter drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
                                <circle cx="48%" cy="55%" r="35" fill="url(#blightHotspot)" className="filter drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                                <circle cx="62%" cy="32%" r="20" fill="url(#blightHotspot)" className="filter drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]" />
                              </g>
                              {/* Spot indicator lines */}
                              <line x1="48%" y1="55%" x2="70%" y2="80%" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="3 3" />
                            </svg>
                          ) : (
                            // Healthy scanning outline
                            <svg className="w-full h-full absolute inset-0 border-2 border-[#22C55E]/40 rounded-xl animate-pulse">
                              <defs>
                                <radialGradient id="healthyGlow" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="rgba(34, 197, 94, 0.2)" />
                                  <stop offset="100%" stopColor="rgba(34, 197, 94, 0)" />
                                </radialGradient>
                              </defs>
                              <rect x="0" y="0" width="100%" height="100%" fill="url(#healthyGlow)" />
                            </svg>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-64 rounded-xl border border-white/5 bg-[#030712]/50 flex flex-col items-center justify-center text-[#9CA3AF] text-center">
                      <FiCamera className="text-3xl text-white/10 mb-2" />
                      <span className="text-xs">{activeTrans.heatmapDesc}</span>
                    </div>
                  )}
                </div>

                {/* Map stats */}
                {showReport && (
                  <div className="mt-4 p-3.5 rounded-xl border border-white/[0.05] bg-white/[0.01] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#9CA3AF] block">{activeTrans.affectedArea}</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">
                        {simulationMode === 'diseased' ? '18%' : '0%'}
                      </span>
                    </div>
                    <div className="text-center">
                      <span className="text-[#9CA3AF] block">{activeTrans.leafDamage}</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">
                        {simulationMode === 'diseased' ? activeTrans.severityVal : activeTrans.nonePerfect}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#9CA3AF] block">{activeTrans.spreadPattern}</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">
                        {simulationMode === 'diseased' ? activeTrans.localized : activeTrans.na}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 3 — AI ANALYSIS PIPELINE
            ═══════════════════════════════════════════════════════════════ */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12"
            >
              <div className="w-full rounded-2xl border border-[#22C55E]/20 bg-[#111827]/60 p-6 shadow-xl">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-base font-bold text-[#F9FAFB] flex items-center gap-2">
                    <FiLoader className="animate-spin text-[#22C55E]" /> {activeTrans.pipelineTitle}
                  </h3>
                  <span className="font-mono text-xs text-[#22C55E] font-bold">{analysisProgress}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden mb-6">
                  <div
                    className="h-full bg-gradient-to-r from-[#22C55E] to-[#06B6D4] transition-all duration-75"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>

                {/* Steps layout */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3.5">
                  {pipelineSteps.map((step, index) => {
                    const isActive = index === analysisStepIndex;
                    const isDone = index < analysisStepIndex;
                    return (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border text-center transition-all duration-300 ${
                          isActive
                            ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E] scale-[1.03]'
                            : isDone
                              ? 'bg-white/5 border-white/10 text-emerald-400'
                              : 'bg-white/[0.01] border-white/5 text-[#9CA3AF]/60'
                        }`}
                      >
                        <span className="text-[10px] block font-mono">STEP 0{index + 1}</span>
                        <span className="text-xs font-bold block mt-1 leading-snug">{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ═══════════════════════════════════════════════════════════════
            DIAGNOSIS REPORT CONTAINER (SECTIONS 4-15)
            ═══════════════════════════════════════════════════════════════ */}
        {showReport && (
          apiData && apiData.prediction.confidence < 60 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center max-w-2xl mx-auto shadow-2xl backdrop-blur-xl mb-12"
            >
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                <FiAlertTriangle className="text-red-400 text-3xl animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-red-400 mb-2">Low Confidence Prediction</h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed mb-6">
                Please upload a clearer image or capture the affected leaf directly. Ensure stable lighting and center the leaf inside the frame to allow accurate diagnostics.
              </p>
              <div className="text-xs text-[#9CA3AF] font-mono bg-[#030712]/50 p-3 rounded-lg inline-block border border-white/5">
                Model confidence: {apiData.prediction.confidence}% (Required: 60%+)
              </div>
            </motion.div>
          ) : isWeedDetection ? (
            <WeedDetectionReport data={apiData} />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Primary Report Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* SECTION 4 — DIAGNOSIS SUMMARY */}
                <div className="lg:col-span-8">
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl h-full flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                        <div>
                          <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.registryLabel || 'AI Plant Doctor Registry'}</span>
                          <h2 className="text-2xl font-black text-[#F9FAFB] tracking-wide">
                            {isWeedDetection ? 'YOLO Weed Detection Report' : activeTrans.reportTitle}
                          </h2>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          isWeedDetection
                            ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300'
                            : simulationMode === 'diseased'
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        }`}>
                          {isWeedDetection ? 'WEED DETECTED' : (simulationMode === 'diseased' ? activeTrans.pathologyFlagged : activeTrans.healthyBaseline)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.plantLabel}</span>
                            <span className="text-sm font-bold text-[#F9FAFB] mt-1.5 block">
                              {apiData ? apiData.report.crop : activeTrans.plantVal}
                            </span>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.diseaseLabel}</span>
                            <span className={`text-sm font-bold mt-1.5 block ${isWeedDetection ? 'text-yellow-300' : (simulationMode === 'diseased' ? 'text-red-400' : 'text-green-400')}`}>
                              {apiData ? apiData.prediction.disease : (simulationMode === 'diseased' ? activeTrans.diseaseVal : activeTrans.diseaseValH)}
                            </span>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.confidenceLabel}</span>
                            <span className="text-sm font-bold text-[#F9FAFB] mt-1.5 block">
                              {apiData ? `${apiData.prediction.confidence.toFixed(1)}%` : (simulationMode === 'diseased' ? '96.8%' : '98.5%')}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.severityLabel}</span>
                            <span className={`text-sm font-bold mt-1.5 block ${simulationMode === 'diseased' ? 'text-amber-400 animate-pulse' : 'text-green-400'}`}>
                              {apiData ? apiData.report.severity : (simulationMode === 'diseased' ? activeTrans.severityVal : activeTrans.severityValH)}
                            </span>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.riskLabel}</span>
                            <span className={`text-sm font-bold mt-1.5 block ${simulationMode === 'diseased' ? 'text-amber-400' : 'text-green-400'}`}>
                              {apiData ? apiData.report.spread_risk : (simulationMode === 'diseased' ? activeTrans.riskVal : activeTrans.riskValH)}
                            </span>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                            <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase tracking-wider">{activeTrans.progressionLabel}</span>
                            <span className="text-sm font-bold text-[#F9FAFB] mt-1.5 block">
                              {apiData ? apiData.report.disease_stage : (simulationMode === 'diseased' ? activeTrans.progressionVal : activeTrans.progressionValH)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SECTION 6 — LAYMAN EXPLANATION */}
                    <div className="mt-6 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                      <h3 className="text-xs font-mono font-bold text-[#9CA3AF] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FiInfo className="text-[#22C55E]" /> {activeTrans.meansTitle}
                      </h3>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {apiData ? apiData.report.description : (simulationMode === 'diseased' ? activeTrans.meansVal : activeTrans.meansValH)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SECTIONS 8 & 10 — SEVERITY GAUGE & WEATHER */}
                <div className="lg:col-span-4 space-y-8">
                  
                  {/* Severity Circular Meter */}
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl flex flex-col items-center justify-between">
                    <div className="w-full text-left mb-2">
                      <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.metricsDial || 'Metrics Dial'}</span>
                      <h3 className="text-base font-bold text-[#F9FAFB]">{activeTrans.severityMeterTitle}</h3>
                    </div>

                    {/* Circular SVG Gauge */}
                    <div className="relative w-40 h-40 flex items-center justify-center my-3">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background circle */}
                        <circle
                          cx="80"
                          cy="80"
                          r="60"
                          fill="none"
                          stroke="rgba(255, 255, 255, 0.04)"
                          strokeWidth="8"
                        />
                        {/* Animated foreground dial */}
                        <motion.circle
                          cx="80"
                          cy="80"
                          r="60"
                          fill="none"
                          stroke={simulationMode === 'diseased' ? '#f59e0b' : '#22c55e'}
                          strokeWidth="8"
                          strokeDasharray="377"
                          initial={{ strokeDashoffset: 377 }}
                          animate={{
                            strokeDashoffset: 377 - (377 * (apiData ? (
                              apiData.report.severity.toLowerCase() === 'low' ? 20 :
                              apiData.report.severity.toLowerCase() === 'moderate' ? 45 :
                              apiData.report.severity.toLowerCase() === 'high' ? 75 :
                              apiData.report.severity.toLowerCase() === 'critical' ? 95 : 0
                            ) : (simulationMode === 'diseased' ? 45 : 100))) / 100
                          }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Inner dial text */}
                      <div className="absolute text-center">
                        <span className="text-2xl font-black text-[#F9FAFB] tracking-tight">
                          {apiData ? (
                            apiData.report.severity === 'None' ? '98%' :
                            apiData.report.severity === 'Low' ? '20%' :
                            apiData.report.severity === 'Moderate' ? '45%' :
                            apiData.report.severity === 'High' ? '75%' : '95%'
                          ) : (simulationMode === 'diseased' ? '45%' : '98%')}
                        </span>
                        <span className="text-[10px] text-[#9CA3AF] block font-mono uppercase mt-0.5">
                          {apiData ? (
                            apiData.report.severity === 'None' ? 'OPTIMAL' : apiData.report.severity.toUpperCase()
                          ) : (simulationMode === 'diseased' ? activeTrans.moderate : activeTrans.optimal)}
                        </span>
                      </div>
                    </div>

                    <div className="w-full space-y-2 pt-3 border-t border-white/5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#9CA3AF]">{activeTrans.yieldLoss}:</span>
                        <span className={`font-semibold ${simulationMode === 'diseased' ? 'text-red-400' : 'text-green-400'}`}>
                          {apiData ? apiData.report.yield_loss : (simulationMode === 'diseased' ? '12%' : '0%')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9CA3AF]">{activeTrans.successRate}:</span>
                        <span className="font-semibold text-green-400">
                          {simulationMode === 'diseased' ? '89%' : '100%'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Weather Forecast (Section 10) */}
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                    <div className="mb-4">
                      <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.forecastingEngine || 'Forecasting Engine'}</span>
                      <h3 className="text-base font-bold text-[#F9FAFB]">{activeTrans.weatherTitle}</h3>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs mb-4">
                      <div className="p-2.5 rounded-lg border border-white/5 bg-white/[0.01]">
                        <span className="text-[#9CA3AF] block">{activeTrans.today || 'Today'}</span>
                        <span className={`font-bold block mt-1.5 ${simulationMode === 'diseased' ? 'text-yellow-400' : 'text-green-400'}`}>
                          {simulationMode === 'diseased' ? activeTrans.forecastToday : activeTrans.lowRisk}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-white/5 bg-white/[0.01]">
                        <span className="text-[#9CA3AF] block">{activeTrans.tomorrow || 'Tomorrow'}</span>
                        <span className={`font-bold block mt-1.5 ${simulationMode === 'diseased' ? 'text-red-400' : 'text-green-400'}`}>
                          {simulationMode === 'diseased' ? activeTrans.forecastTom : activeTrans.lowRisk}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-white/5 bg-white/[0.01]">
                        <span className="text-[#9CA3AF] block">{activeTrans.nextWeek || 'Next Week'}</span>
                        <span className="text-green-400 font-bold block mt-1.5">
                          {simulationMode === 'diseased' ? activeTrans.forecastWeek : activeTrans.lowRisk}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg border border-white/5 bg-white/[0.02] text-[11px] text-[#9CA3AF] flex items-start gap-2 leading-relaxed">
                      <FiCloudRain className="text-cyan-400 text-sm mt-0.5 shrink-0 animate-bounce" />
                      <p>{simulationMode === 'diseased' ? activeTrans.weatherDesc : activeTrans.safeClimate}</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* SECTION 7 — AI TREATMENT PLAN ROADMAP (or Health Maintenance Recommendations) */}
              <section className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                <div className="mb-6">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.recoveryBlueprint || 'Recovery Blueprint'}</span>
                  <h2 className="text-xl font-bold text-[#F9FAFB]">
                    {simulationMode === 'healthy' ? 'Health Maintenance Recommendations' : activeTrans.treatmentTitle}
                  </h2>
                </div>

                {/* Stepped Timeline Design */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  {[
                    { step: activeTrans.step1Title, title: simulationMode === 'healthy' ? 'Standard Protocol' : activeTrans.immediateCleanse, text: apiData ? apiData.report.treatment_steps[0] : (simulationMode === 'diseased' ? activeTrans.step1 : activeTrans.step1H) },
                    { step: activeTrans.step2Title, title: simulationMode === 'healthy' ? 'Hydration Baseline' : activeTrans.treatmentDose, text: apiData ? apiData.report.treatment_steps[1] : (simulationMode === 'diseased' ? activeTrans.step2 : activeTrans.step2H) },
                    { step: activeTrans.step3Title, title: simulationMode === 'healthy' ? 'Soil Nutrition' : activeTrans.irrigationSwitch, text: apiData ? apiData.report.treatment_steps[2] : (simulationMode === 'diseased' ? activeTrans.step3 : activeTrans.step3H) },
                    { step: activeTrans.step4Title, title: simulationMode === 'healthy' ? 'Canopy Care' : activeTrans.canopyMonitoring, text: apiData ? apiData.report.treatment_steps[3] : (simulationMode === 'diseased' ? activeTrans.step4 : activeTrans.step4H) }
                  ].map((roadmap, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.01] relative hover:border-white/10 transition-all duration-300"
                    >
                      <span className="text-[10px] text-[#22C55E] uppercase font-mono font-bold tracking-wider block mb-1.5">
                        {roadmap.step}
                      </span>
                      <h4 className="text-sm font-bold text-[#F9FAFB]">{roadmap.title}</h4>
                      <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">{roadmap.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTIONS 9, 11, 13 — PREVENTION, RECOVERY & REPUTATION */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Recovery Timeline (Section 11) - HIDDEN if healthy plant */}
                <div className="lg:col-span-8 space-y-8">
                  {simulationMode !== 'healthy' && (
                    <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                      <div className="mb-6">
                        <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.rehabTracking || 'Crop Rehabilitation Tracking'}</span>
                        <h3 className="text-lg font-bold text-[#F9FAFB]">{activeTrans.recoveryTitle}</h3>
                      </div>

                      <div className="relative pl-6 space-y-5 border-l border-white/10">
                        {[
                          { day: activeTrans.day1Title, desc: apiData ? apiData.report.recovery_timeline[0] : activeTrans.recDay1 },
                          { day: activeTrans.day5Title, desc: apiData ? apiData.report.recovery_timeline[1] : activeTrans.recDay5 },
                          { day: activeTrans.day10Title, desc: apiData ? apiData.report.recovery_timeline[2] : activeTrans.recDay10 },
                          { day: activeTrans.day15Title, desc: apiData ? apiData.report.recovery_timeline[3] : activeTrans.recDay15 }
                        ].map((milestone, idx) => (
                          <div key={idx} className="relative">
                            <div className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-[#030712]" />
                            <span className="text-xs font-bold text-[#22C55E] font-mono uppercase tracking-wider block">{milestone.day}</span>
                            <p className="text-xs text-[#9CA3AF] mt-0.5 leading-relaxed">{milestone.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Long-term prevention strategies */}
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                    <div className="mb-5">
                      <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.preventionProtocols || 'Prevention Protocols'}</span>
                      <h3 className="text-lg font-bold text-[#F9FAFB]">{activeTrans.preventionTitle}</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { icon: <FiWind className="text-[#22C55E]" />, title: activeTrans.improveAirflow, text: apiData ? apiData.report.prevention_steps[0] : (simulationMode === 'diseased' ? activeTrans.prev1 : activeTrans.prev1H) },
                        { icon: <FiCloudRain className="text-cyan-400" />, title: activeTrans.avoidOverwatering, text: apiData ? apiData.report.prevention_steps[1] : (simulationMode === 'diseased' ? activeTrans.prev2 : activeTrans.prev2H) },
                        { icon: <FiCalendar className="text-purple-400" />, title: activeTrans.rotateCrops, text: apiData ? apiData.report.prevention_steps[2] : (simulationMode === 'diseased' ? activeTrans.prev3 : activeTrans.prev3H) },
                        { icon: <FiPlus className="text-amber-400" />, title: activeTrans.cropSpacing, text: apiData ? apiData.report.prevention_steps[3] : (simulationMode === 'diseased' ? activeTrans.prev4 : activeTrans.prev4H) }
                      ].map((strat, i) => (
                        <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-start gap-3.5 hover:border-white/10 transition-all duration-300">
                          <div className="p-2 rounded-lg bg-white/5 mt-0.5 text-base">{strat.icon}</div>
                          <div>
                            <h4 className="text-xs font-bold text-[#F9FAFB]">{strat.title}</h4>
                            <p className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">{strat.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Similar previous cases (Section 13) */}
                <div className="lg:col-span-4 space-y-8">
                  
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                    <div className="mb-4">
                      <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.agronomistTrustLogs || 'Agronomist Trust Logs'}</span>
                      <h3 className="text-base font-bold text-[#F9FAFB]">{activeTrans.casesTitle}</h3>
                    </div>

                    <div className="space-y-3.5">
                      <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                        <span className="text-[10px] text-emerald-400 font-bold font-mono block uppercase">{activeTrans.case01 || 'Case 01'}</span>
                        <p className="text-xs text-[#F9FAFB] font-semibold mt-1">
                          {apiData ? apiData.report.similar_cases[0] : activeTrans.caseA}
                        </p>
                        <span className="text-[9px] text-[#9CA3AF] block mt-1 font-mono uppercase">{activeTrans.gujaratZone || 'Zone 4 Area, Gujarat'}</span>
                      </div>
                      <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                        <span className="text-[10px] text-emerald-400 font-bold font-mono block uppercase">{activeTrans.case02 || 'Case 02'}</span>
                        <p className="text-xs text-[#F9FAFB] font-semibold mt-1">
                          {apiData ? apiData.report.similar_cases[1] : activeTrans.caseB}
                        </p>
                        <span className="text-[9px] text-[#9CA3AF] block mt-1 font-mono uppercase">{activeTrans.maharashtraZone || 'West Basin, Maharashtra'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Exporter triggers (Section 14) */}
                  <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl space-y-3">
                    <div className="mb-2">
                      <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.reportManagement || 'Report Management'}</span>
                      <h3 className="text-base font-bold text-[#F9FAFB]">{activeTrans.downloadTitle}</h3>
                    </div>

                    <button
                      onClick={generatePDFReport}
                      className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs transition-all duration-300 hover:bg-white/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FiFileText className="text-[#22C55E]" />
                      {activeTrans.btnPDF}
                    </button>

                    <button
                      onClick={() => triggerExportAlert(activeTrans.shareAlert || 'Mock Action: Report Shared Link Copied!')}
                      className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs transition-all duration-300 hover:bg-white/10 flex items-center justify-center gap-2"
                    >
                      <FiShare2 className="text-[#06B6D4]" />
                      {activeTrans.btnShare}
                    </button>

                    <button
                      onClick={() => triggerExportAlert(activeTrans.saveAlert || 'Mock Action: Report Saved to Farm Logs Database!')}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold text-xs transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.25)] flex items-center justify-center gap-2"
                    >
                      <FiHeart />
                      {activeTrans.btnSave}
                    </button>

                    <AnimatePresence>
                      {exportMessage && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="p-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 text-[#06B6D4] text-[11px] font-bold text-center"
                        >
                          {exportMessage}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </div>

              {/* SECTION 12 — RECOMMENDED BIO-CONTROL PRODUCTS */}
              <section className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                <div className="mb-6">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">{activeTrans.bioDoseRecommender || 'AI Bio-Dose Recommender'}</span>
                  <h2 className="text-xl font-bold text-[#F9FAFB]">{activeTrans.productsTitle}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      name: apiData ? apiData.report.products[0].name : (simulationMode === 'diseased' ? activeTrans.prod1Name : activeTrans.prod1NameH),
                      desc: apiData ? apiData.report.products[0].desc : (simulationMode === 'diseased' ? activeTrans.prod1Desc : activeTrans.prod1DescH),
                      freq: apiData ? apiData.report.products[0].freq : (simulationMode === 'diseased' ? activeTrans.prod1Freq : activeTrans.prod1FreqH),
                      rating: apiData ? apiData.report.products[0].rating : '92%',
                      impact: apiData ? apiData.report.products[0].impact : (activeTrans.impact1 || 'Immediate pathogen barrier')
                    },
                    {
                      name: apiData ? apiData.report.products[1].name : (simulationMode === 'diseased' ? activeTrans.prod2Name : activeTrans.prod2NameH),
                      desc: apiData ? apiData.report.products[1].desc : (simulationMode === 'diseased' ? activeTrans.prod2Desc : activeTrans.prod2DescH),
                      freq: apiData ? apiData.report.products[1].freq : (simulationMode === 'diseased' ? activeTrans.prod2Freq : activeTrans.prod2FreqH),
                      rating: apiData ? apiData.report.products[1].rating : '78%',
                      impact: apiData ? apiData.report.products[1].impact : (activeTrans.impact2 || 'Repels vector pests & molds')
                    },
                    {
                      name: apiData ? apiData.report.products[2].name : (simulationMode === 'diseased' ? activeTrans.prod3Name : activeTrans.prod3NameH),
                      desc: apiData ? apiData.report.products[2].desc : (simulationMode === 'diseased' ? activeTrans.prod3Desc : activeTrans.prod3DescH),
                      freq: apiData ? apiData.report.products[2].freq : (simulationMode === 'diseased' ? activeTrans.prod3Freq : activeTrans.prod3FreqH),
                      rating: apiData ? apiData.report.products[2].rating : '85%',
                      impact: apiData ? apiData.report.products[2].impact : (activeTrans.impact3 || 'Enhances crop root microflora')
                    }
                  ].map((prod, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-xl border border-white/[0.05] bg-white/[0.01] flex flex-col justify-between hover:border-white/10 transition-all duration-300"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-sm font-bold text-[#F9FAFB]">{prod.name}</h4>
                          <FiShoppingBag className="text-xs text-[#22C55E]" />
                        </div>
                        <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4">{prod.desc}</p>
                        
                        <div className="space-y-2 border-t border-white/5 pt-3 text-[11px] text-[#9CA3AF]">
                          <div className="flex justify-between">
                            <span>{activeTrans.appFrequency || 'Application Frequency'}:</span>
                            <span className="text-[#F9FAFB] font-semibold">{prod.freq}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{activeTrans.recoveryEffectiveness || 'Recovery Effectiveness'}:</span>
                            <span className="text-green-400 font-bold">{prod.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-[10px] text-[#9CA3AF] text-center font-semibold">
                        {activeTrans.impactLabel || 'Impact'}: {prod.impact}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

            </motion.div>
          )
        )}

      </main>
    </div>
  );
}
