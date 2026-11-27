// Crop advisor: "Which crop should I grow this month / this season / in my soil?"
// Built-in farm calendar and soil guide for Andhra Pradesh and Telangana,
// in Telugu, Hindi and English. Works offline (also bundled into the app).
//
// Seasons (AP / Telangana): Kharif = June–September (rainy, "vanakalam"),
// Rabi = October–January ("yasangi"), Summer = February–May.

// --------------------------------------------------------------- crop names
export const ADVICE_CROPS = {
  paddy: { te: 'వరి', hi: 'धान', en: 'Paddy' },
  cotton: { te: 'పత్తి', hi: 'कपास', en: 'Cotton' },
  chilli: { te: 'మిరప', hi: 'मिर्च', en: 'Chilli' },
  tomato: { te: 'టమాటా', hi: 'टमाटर', en: 'Tomato' },
  maize: { te: 'మొక్కజొన్న', hi: 'मक्का', en: 'Maize' },
  groundnut: { te: 'వేరుశనగ', hi: 'मूंगफली', en: 'Groundnut' },
  redgram: { te: 'కంది', hi: 'अरहर', en: 'Red gram' },
  bengalgram: { te: 'శనగ', hi: 'चना', en: 'Bengal gram' },
  blackgram: { te: 'మినుము', hi: 'उड़द', en: 'Black gram' },
  greengram: { te: 'పెసర', hi: 'मूंग', en: 'Green gram' },
  sesame: { te: 'నువ్వులు', hi: 'तिल', en: 'Sesame' },
  sunflower: { te: 'పొద్దుతిరుగుడు', hi: 'सूरजमुखी', en: 'Sunflower' },
  jowar: { te: 'జొన్న', hi: 'ज्वार', en: 'Jowar' },
  millets: { te: 'చిరుధాన్యాలు (సజ్జ, రాగి)', hi: 'मोटे अनाज (बाजरा, रागी)', en: 'Millets (bajra, ragi)' },
  sugarcane: { te: 'చెరకు', hi: 'गन्ना', en: 'Sugarcane' },
  vegetables: { te: 'కూరగాయలు', hi: 'सब्ज़ियाँ', en: 'Vegetables' },
};

// --------------------------------------------------------------- seasons
export const SEASONS = {
  kharif: {
    name: { te: 'ఖరీఫ్ (వానాకాలం)', hi: 'खरीफ़ (बरसात)', en: 'Kharif (rainy season)' },
    months: [6, 7, 8, 9],
    crops: [
      ['paddy', { te: 'తొలకరి వర్షాలతో జూన్–జూలైలో నారు పోయండి', hi: 'पहली बारिश के साथ जून–जुलाई में नर्सरी डालें', en: 'Raise the nursery in June–July with the first rains' }],
      ['cotton', { te: 'జూన్–జూలైలో తగినంత వర్షం తర్వాత విత్తండి', hi: 'जून–जुलाई में पर्याप्त बारिश के बाद बोएँ', en: 'Sow in June–July after good rain' }],
      ['redgram', { te: 'జూన్–జూలై; పత్తి లేదా జొన్నతో అంతర పంటగా మంచిది', hi: 'जून–जुलाई; कपास या ज्वार के साथ अंतर-फसल के लिए अच्छी', en: 'June–July; a good intercrop with cotton or jowar' }],
      ['maize', { te: 'జూన్–జూలైలో విత్తండి', hi: 'जून–जुलाई में बोएँ', en: 'Sow in June–July' }],
      ['groundnut', { te: 'ఎర్ర నేలల్లో వర్షాధారంగా జూన్–జూలై', hi: 'लाल मिट्टी में बारानी, जून–जुलाई', en: 'Rainfed in red soils, June–July' }],
      ['chilli', { te: 'జూలై–సెప్టెంబర్‌లో నాట్లు వేయండి', hi: 'जुलाई–सितंबर में रोपाई करें', en: 'Transplant in July–September' }],
    ],
    tip: {
      te: 'నేల బాగా తడిసిన తర్వాతే (సుమారు 60 మి.మీ. వర్షం) విత్తండి. వర్షాలు ఆలస్యమైతే తక్కువ కాలపు రకాలు ఎంచుకోండి.',
      hi: 'मिट्टी अच्छी तरह गीली होने (लगभग 60 मिमी बारिश) के बाद ही बोएँ। बारिश देर से हो तो कम अवधि की किस्में चुनें।',
      en: 'Sow only after the soil is well wetted (about 60 mm of rain). If the rains are late, choose short-duration varieties.',
    },
  },
  rabi: {
    name: { te: 'రబీ (యాసంగి)', hi: 'रबी', en: 'Rabi (winter season)' },
    months: [10, 11, 12, 1],
    crops: [
      ['bengalgram', { te: 'అక్టోబర్–నవంబర్; నల్ల నేలల్లో నిల్వ తేమతో', hi: 'अक्टूबर–नवंबर; काली मिट्टी में बची नमी पर', en: 'October–November, on stored moisture in black soils' }],
      ['maize', { te: 'అక్టోబర్–నవంబర్‌లో నీటి వసతితో', hi: 'अक्टूबर–नवंबर में सिंचाई के साथ', en: 'October–November, with irrigation' }],
      ['groundnut', { te: 'నవంబర్–డిసెంబర్‌లో నీటి వసతితో', hi: 'नवंबर–दिसंबर में सिंचाई के साथ', en: 'November–December, with irrigation' }],
      ['paddy', { te: 'నీరు ఖచ్చితంగా ఉంటేనే డిసెంబర్–జనవరిలో యాసంగి వరి', hi: 'पानी पक्का हो तभी दिसंबर–जनवरी में रबी धान', en: 'Rabi paddy in December–January, only where water is assured' }],
      ['tomato', { te: 'అక్టోబర్–నవంబర్‌లో నాటండి — టమాటాకు ఉత్తమ కాలం', hi: 'अक्टूबर–नवंबर में रोपें — टमाटर का सबसे अच्छा मौसम', en: 'Plant in October–November — the best season for tomato' }],
      ['sunflower', { te: 'అక్టోబర్–నవంబర్‌లో విత్తండి', hi: 'अक्टूबर–नवंबर में बोएँ', en: 'Sow in October–November' }],
    ],
    tip: {
      te: 'రబీ పంటలు నేలలో నిల్వ తేమ లేదా నీటి వసతిపై ఆధారపడతాయి — మీ దగ్గర ఉన్న నీటిని బట్టి పంట ఎంచుకోండి.',
      hi: 'रबी की फसलें मिट्टी की बची नमी या सिंचाई पर निर्भर हैं — अपने पास के पानी के हिसाब से फसल चुनें।',
      en: 'Rabi crops depend on stored soil moisture or irrigation — choose by the water you have.',
    },
  },
  summer: {
    name: { te: 'వేసవి', hi: 'गर्मी (ज़ायद)', en: 'Summer' },
    months: [2, 3, 4, 5],
    crops: [
      ['greengram', { te: 'ఫిబ్రవరి–మార్చి; 65–70 రోజుల్లో చేతికి వస్తుంది', hi: 'फरवरी–मार्च; 65–70 दिन में तैयार', en: 'February–March; ready in 65–70 days' }],
      ['blackgram', { te: 'ఫిబ్రవరి–మార్చి; వరి కోత తర్వాత మంచిది', hi: 'फरवरी–मार्च; धान कटाई के बाद अच्छी', en: 'February–March; good after the paddy harvest' }],
      ['sesame', { te: 'ఫిబ్రవరిలో; తక్కువ నీటితో పండుతుంది', hi: 'फरवरी में; कम पानी में होता है', en: 'In February; needs little water' }],
      ['vegetables', { te: 'డ్రిప్ సాగుతో కూరగాయలు', hi: 'ड्रिप सिंचाई के साथ सब्ज़ियाँ', en: 'Vegetables with drip irrigation' }],
      ['millets', { te: 'తక్కువ నీరు, వేడిని తట్టుకుంటాయి', hi: 'कम पानी, गर्मी सह लेते हैं', en: 'Low water, handle the heat' }],
    ],
    tip: {
      te: 'వేసవిలో నీరు తక్కువ — తక్కువ కాలం, తక్కువ నీరు కావాల్సిన పంటలు ఎంచుకోండి, సాయంత్రం నీరు పెట్టండి.',
      hi: 'गर्मी में पानी कम होता है — कम अवधि और कम पानी वाली फसलें चुनें, सिंचाई शाम को करें।',
      en: 'Water is short in summer — choose short, low-water crops and irrigate in the evening.',
    },
  },
};

// --------------------------------------------------------------- soils
export const SOILS = {
  black: {
    name: { te: 'నల్ల రేగడి నేల', hi: 'काली मिट्टी', en: 'Black soil' },
    crops: ['cotton', 'redgram', 'chilli', 'bengalgram', 'jowar', 'sunflower'],
    tip: {
      te: 'నల్ల రేగడి నేల నీటిని బాగా పట్టి ఉంచుతుంది — ఎక్కువ నీరు పెట్టకండి, భారీ వర్షంలో నీరు బయటకు పోయేలా కాలువలు తీయండి.',
      hi: 'काली मिट्टी पानी अच्छी तरह रोकती है — ज़्यादा पानी न दें, भारी बारिश में पानी निकलने के लिए नालियाँ बनाएँ।',
      en: 'Black soil holds water well — do not over-water, and make drainage channels for heavy rain.',
    },
    kw: ['black soil', 'black cotton soil', 'regur', 'నల్ల రేగడి', 'నల్లరేగడి', 'నల్ల నేల', 'నల్లనేల', 'నల్ల మట్టి', 'నల్లమట్టి', 'రేగడి', 'काली मिट्टी', 'काली'],
  },
  red: {
    name: { te: 'ఎర్ర నేల', hi: 'लाल मिट्टी', en: 'Red soil' },
    crops: ['groundnut', 'redgram', 'millets', 'maize', 'tomato', 'chilli'],
    tip: {
      te: 'ఎర్ర నేలలో నీరు త్వరగా ఇంకిపోతుంది, పోషకాలు తక్కువ — పశువుల ఎరువు వేసి, తక్కువ మోతాదులో తరచూ నీరు పెట్టండి.',
      hi: 'लाल मिट्टी में पानी जल्दी निकल जाता है और पोषक तत्व कम होते हैं — गोबर की खाद डालें और थोड़ा-थोड़ा बार-बार पानी दें।',
      en: 'Red soil drains fast and is low in nutrients — add farmyard manure and give light, frequent irrigation.',
    },
    kw: ['red soil', 'ఎర్ర నేల', 'ఎర్రనేల', 'ఎర్ర మట్టి', 'ఎర్రమట్టి', 'చల్క', 'लाल मिट्टी', 'लाल'],
  },
  sandy: {
    name: { te: 'ఇసుక నేల', hi: 'बलुई (रेतीली) मिट्टी', en: 'Sandy soil' },
    crops: ['groundnut', 'sesame', 'greengram', 'millets', 'vegetables'],
    tip: {
      te: 'ఇసుక నేల త్వరగా ఆరిపోతుంది — మల్చింగ్, డ్రిప్ సాగు వాడండి, సేంద్రియ ఎరువు వేయండి.',
      hi: 'रेतीली मिट्टी जल्दी सूखती है — मल्चिंग और ड्रिप सिंचाई अपनाएँ, जैविक खाद डालें।',
      en: 'Sandy soil dries out fast — use mulch and drip irrigation, and add organic manure.',
    },
    kw: ['sandy', 'sand', 'ఇసుక', 'बलुई', 'रेतीली', 'रेत'],
  },
  clay: {
    name: { te: 'బంక మట్టి నేల', hi: 'चिकनी मिट्टी', en: 'Clay soil' },
    crops: ['paddy', 'sugarcane', 'jowar', 'bengalgram'],
    tip: {
      te: 'బంక మట్టి నీటిని పట్టి ఉంచి గట్టిపడుతుంది — వరికి అనుకూలం; సరైన తేమలోనే దున్నండి.',
      hi: 'चिकनी मिट्टी पानी रोकती है और सख़्त हो जाती है — धान के लिए अच्छी; सही नमी पर ही जुताई करें।',
      en: 'Clay soil holds water and turns hard — good for paddy; plough only at the right moisture.',
    },
    kw: ['clay', 'clayey', 'బంక మట్టి', 'బంకమట్టి', 'చిక్కటి మట్టి', 'चिकनी'],
  },
  alluvial: {
    name: { te: 'ఒండ్రు (డెల్టా) నేల', hi: 'जलोढ़ (कछारी) मिट्टी', en: 'Alluvial (delta) soil' },
    crops: ['paddy', 'maize', 'sugarcane', 'vegetables', 'blackgram'],
    tip: {
      te: 'ఒండ్రు నేల సారవంతమైనది — చాలా పంటలకు అనుకూలం; ఎరువుల కోసం భూసార పరీక్ష చేయించండి.',
      hi: 'जलोढ़ मिट्टी उपजाऊ है — ज़्यादातर फसलों के लिए अच्छी; खाद तय करने के लिए मिट्टी की जाँच कराएँ।',
      en: 'Alluvial (delta) soil is fertile and suits most crops — get a soil test to decide fertilizer.',
    },
    kw: ['alluvial', 'delta', 'river soil', 'ఒండ్రు', 'ఒండ్రుమట్టి', 'ఒండ్రు మట్టి', 'డెల్టా', 'जलोढ़', 'कछारी'],
  },
  loamy: {
    name: { te: 'లోమీ (గరప) నేల', hi: 'दोमट मिट्टी', en: 'Loamy soil' },
    crops: ['vegetables', 'tomato', 'maize', 'groundnut', 'cotton'],
    tip: {
      te: 'లోమీ నేల చాలా పంటలకు ఉత్తమం — కంపోస్ట్‌తో సారాన్ని కాపాడుకోండి.',
      hi: 'दोमट मिट्टी ज़्यादातर फसलों के लिए सबसे अच्छी है — कम्पोस्ट से इसकी उपजाऊ शक्ति बनाए रखें।',
      en: 'Loamy soil is ideal for most crops — keep it rich with compost.',
    },
    kw: ['loam', 'loamy', 'లోమీ', 'గరప', 'दोमट'],
  },
};

// --------------------------------------------------------------- months
const MONTHS = [
  { en: 'January', te: 'జనవరి', hi: 'जनवरी', kw: ['january', 'jan'] },
  { en: 'February', te: 'ఫిబ్రవరి', hi: 'फरवरी', kw: ['february', 'feb', 'फ़रवरी'] },
  { en: 'March', te: 'మార్చి', hi: 'मार्च', kw: ['march'] },
  { en: 'April', te: 'ఏప్రిల్', hi: 'अप्रैल', kw: ['april', 'apr'] },
  { en: 'May', te: 'మే', hi: 'मई', kw: ['may'] },
  { en: 'June', te: 'జూన్', hi: 'जून', kw: ['june', 'jun'] },
  { en: 'July', te: 'జూలై', hi: 'जुलाई', kw: ['july', 'jul', 'జులై'] },
  { en: 'August', te: 'ఆగస్టు', hi: 'अगस्त', kw: ['august', 'aug', 'ఆగష్టు'] },
  { en: 'September', te: 'సెప్టెంబర్', hi: 'सितंबर', kw: ['september', 'sept', 'sep', 'సెప్టెంబరు', 'सितम्बर'] },
  { en: 'October', te: 'అక్టోబర్', hi: 'अक्टूबर', kw: ['october', 'oct', 'అక్టోబరు'] },
  { en: 'November', te: 'నవంబర్', hi: 'नवंबर', kw: ['november', 'nov', 'నవంబరు', 'नवम्बर'] },
  { en: 'December', te: 'డిసెంబర్', hi: 'दिसंबर', kw: ['december', 'dec', 'డిసెంబరు', 'दिसम्बर'] },
];

const SEASON_KW = {
  kharif: ['kharif', 'rainy', 'monsoon', 'ఖరీఫ్', 'ఖరీఫ', 'వానాకాలం', 'వర్షాకాలం', 'खरीफ', 'बरसात', 'मानसून'],
  rabi: ['rabi', 'winter', 'yasangi', 'రబీ', 'యాసంగి', 'చలికాలం', 'रबी', 'सर्दी', 'ठंड'],
  summer: ['summer', 'zaid', 'వేసవి', 'ఎండాకాలం', 'गर्मी', 'जायद', 'ज़ायद'],
};

const NOW_KW = ['now', 'this season', 'this month', 'current season', 'ఇప్పుడు', 'ఈ సీజన్', 'ఈ నెల', 'ఈ కాలం', 'ప్రస్తుతం', 'अभी', 'इस मौसम', 'इस महीने', 'इस सीजन'];

// "Which crop should I grow?" – kept specific so pest questions like
// "which medicine should I spray" are never taken as crop-choice questions.
const INTENT_KW = [
  'which crop', 'what crop', 'which crops', 'what to grow', 'what should i grow', 'what can i grow', 'what to sow',
  'what should i sow', 'what to plant', 'what should i plant', 'best crop', 'crops to grow', 'crop to grow',
  'crop suggestion', 'suggest a crop', 'suggest crop', 'what to cultivate', 'which crop to cultivate', 'crop advice',
  'ఏ పంట', 'ఏ పంటలు', 'ఏం పంట', 'ఏమి పంట', 'ఏ పైరు', 'ఏమి పండించాలి', 'ఏం పండించాలి', 'పండించాలి', 'సాగు చేయాలి',
  'ఏమి విత్తాలి', 'ఏం విత్తాలి', 'విత్తాలి', 'పంట సలహా', 'పంట వేయాలి', 'పంటలు వేయాలి',
  'कौन सी फसल', 'कौनसी फसल', 'कौन-सी फसल', 'कौन सी फसलें', 'क्या उगाएँ', 'क्या उगाएं', 'क्या उगाऊँ', 'क्या बोएँ',
  'क्या बोएं', 'क्या बोऊँ', 'फसल लगाएँ', 'फसल लगाएं', 'फसल लगाऊँ', 'उगाना चाहिए', 'बोना चाहिए', 'फसल की सलाह',
];

const SOIL_WORDS = ['soil', 'land', 'నేల', 'మట్టి', 'భూమి', 'भूमि', 'मिट्टी', 'ज़मीन', 'जमीन'];

// "In which month should I grow which crop?" → a whole-year crop calendar.
const CALENDAR_KW = [
  'which month', 'what month', 'which months', 'month wise', 'month by month', 'crop calendar', 'every month', 'each month',
  'ఏ నెల', 'ఏ నెలలో', 'ఏ నెలల్లో', 'నెలల వారీగా', 'ప్రతి నెల', 'పంటల క్యాలెండర్',
  'किस महीने', 'कौन से महीने', 'कौनसे महीने', 'किन महीनों', 'महीने के हिसाब', 'हर महीने', 'फसल कैलेंडर',
];

const LATIN = /^[\x00-\x7f]+$/;
function has(text, kw) {
  const k = kw.toLowerCase().replace(/़/g, '');
  if (LATIN.test(k)) {
    const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp(`(^|[^a-z])${escaped}(?=$|[^a-z])`).test(text);
  }
  return text.includes(k);
}
const hasAny = (text, list) => list.some((k) => has(text, k));

// Month names in Telugu / Hindi are short (e.g. "మే"), so they must be a whole
// word, optionally with the Telugu "-లో" (in) ending.
function findMonth(text) {
  const tokens = text.split(/[\s,.?!;:()"“”'’-]+/).filter(Boolean);
  for (let i = 0; i < MONTHS.length; i += 1) {
    const m = MONTHS[i];
    const names = [m.te, m.hi, ...m.kw.filter((k) => !LATIN.test(k))].map((s) => s.replace(/़/g, ''));
    if (tokens.some((t) => names.some((n) => t === n || t === `${n}లో` || t === `${n}నెల` || t === `${n}లోనే`))) return i + 1;
    const latin = m.kw.filter((k) => LATIN.test(k));
    if (latin.some((k) => has(text, k))) {
      // "may" is also an English helper word – only count it with "in may" / "month".
      if (m.en === 'May' && !/\bin may\b|\bmay month\b|\bmonth of may\b/.test(text)) continue;
      return i + 1;
    }
  }
  return null;
}

export function seasonOfMonth(month) {
  return Object.keys(SEASONS).find((s) => SEASONS[s].months.includes(month));
}

/**
 * Looks at an (already lower-cased, normalised) question and returns what the
 * farmer is asking for, or null if it is not a crop-choice question.
 */
export function detectAdvice(text, { now = new Date() } = {}) {
  const intent = hasAny(text, INTENT_KW);
  const soilWord = hasAny(text, SOIL_WORDS);
  const soil = soilWord || intent ? Object.keys(SOILS).find((s) => hasAny(text, SOILS[s].kw)) ?? null : null;
  const month = intent || soil ? findMonth(text) : null;
  let season = intent || soil ? Object.keys(SEASON_KW).find((s) => hasAny(text, SEASON_KW[s])) ?? null : null;
  const askedNow = intent && hasAny(text, NOW_KW);

  if (!intent && !(soil && soilWord)) return null;
  // "Which crop in which month?" (no particular month or season named)
  if (intent && !month && !season && hasAny(text, CALENDAR_KW)) return { calendar: true, soil, season: null, month: null };
  let usedMonth = month;
  if (month && !season) season = seasonOfMonth(month);
  if (!season && !soil) {
    // "Which crop should I grow?" with no time or soil → this month.
    usedMonth = now.getMonth() + 1;
    season = seasonOfMonth(usedMonth);
  } else if (askedNow && !month) {
    usedMonth = now.getMonth() + 1;
    season = seasonOfMonth(usedMonth);
  }
  return { season, soil, month: usedMonth ?? null };
}

const pick = (obj, lang) => obj[lang] ?? obj.en;

const TITLES = {
  season: {
    te: (when) => `${when}: వేయదగిన పంటలు`,
    hi: (when) => `${when}: बोने लायक फसलें`,
    en: (when) => `${when}: crops you can grow`,
  },
  soil: {
    te: (soil) => `${soil}కు అనుకూలమైన పంటలు`,
    hi: (soil) => `${soil} के लिए सही फसलें`,
    en: (soil) => `Crops that suit ${soil.toLowerCase()}`,
  },
  both: {
    te: (soil, when) => `${soil} + ${when}: సరిపోయే పంటలు`,
    hi: (soil, when) => `${soil} + ${when}: सही फसलें`,
    en: (soil, when) => `${soil} + ${when}: crops that fit`,
  },
};

const CALENDAR = {
  title: { te: 'నెలల వారీగా పంటల క్యాలెండర్', hi: 'महीने के हिसाब से फसल कैलेंडर', en: 'Crop calendar, month by month' },
  tip: {
    te: 'మీ ప్రాంతంలో వర్షం, నీటి వసతిని బట్టి విత్తే సమయం కొంచెం మారవచ్చు. ఏ నెల గురించైనా అడగండి — ఉదా: "జూలైలో ఏ పంట వేయాలి?"',
    hi: 'आपके इलाके की बारिश और पानी के हिसाब से बुवाई का समय थोड़ा बदल सकता है। किसी भी महीने के बारे में पूछें — जैसे: "जुलाई में कौन सी फसल लगाएँ?"',
    en: 'Sowing time can shift a little with your local rain and water. Ask about any month — for example: "Which crop should I grow in July?"',
  },
};

/** Builds the ready-to-show advice in one language. */
export function buildAdvice({ season, soil, month, calendar }, lang) {
  if (calendar) {
    // One row per season: "Kharif (June – September)" → its crops.
    const items = Object.entries(SEASONS).map(([id, s]) => {
      const fit = soil ? s.crops.filter(([c]) => SOILS[soil].crops.includes(c)) : [];
      const crops = (fit.length ? fit : s.crops).map(([c]) => pick(ADVICE_CROPS[c], lang)).join(', ');
      const range = `${pick(MONTHS[s.months[0] - 1], lang)} – ${pick(MONTHS[s.months[s.months.length - 1] - 1], lang)}`;
      return { id, name: `${pick(s.name, lang)} (${range})`, note: crops };
    });
    const tips = [pick(CALENDAR.tip, lang), soil && pick(SOILS[soil].tip, lang)].filter(Boolean);
    return { status: 'advice', kind: 'calendar', season: null, soil: soil ?? null, month: null, title: pick(CALENDAR.title, lang), items, tips };
  }
  const s = season ? SEASONS[season] : null;
  const so = soil ? SOILS[soil] : null;
  const monthName = month ? pick(MONTHS[month - 1], lang) : null;
  const when = s ? (monthName ? `${monthName} — ${pick(s.name, lang)}` : pick(s.name, lang)) : null;

  let items;
  let kind;
  if (s && so) {
    kind = 'both';
    const fit = s.crops.filter(([id]) => so.crops.includes(id));
    items = (fit.length ? fit : s.crops).map(([id, note]) => ({ id, name: pick(ADVICE_CROPS[id], lang), note: pick(note, lang) }));
  } else if (s) {
    kind = 'season';
    items = s.crops.map(([id, note]) => ({ id, name: pick(ADVICE_CROPS[id], lang), note: pick(note, lang) }));
  } else {
    kind = 'soil';
    items = so.crops.map((id) => ({ id, name: pick(ADVICE_CROPS[id], lang), note: null }));
  }

  const title =
    kind === 'both'
      ? TITLES.both[lang](pick(so.name, lang), when)
      : kind === 'season'
        ? TITLES.season[lang](when)
        : TITLES.soil[lang](pick(so.name, lang));
  const tips = [s && pick(s.tip, lang), so && pick(so.tip, lang)].filter(Boolean);

  return { status: 'advice', kind, season, soil, month, title, items, tips };
}

/** Example questions in each language (used for quick buttons). */
export function adviceQuestion({ season, soil }, lang) {
  if (soil) {
    const n = pick(SOILS[soil].name, lang);
    return { te: `${n}లో ఏ పంట వేయాలి?`, hi: `${n} में कौन सी फसल लगाएँ?`, en: `Which crop should I grow in ${n.toLowerCase()}?` }[lang];
  }
  if (season) {
    const n = pick(SEASONS[season].name, lang);
    return { te: `${n}లో ఏ పంట వేయాలి?`, hi: `${n} में कौन सी फसल लगाएँ?`, en: `Which crop should I grow in ${n.toLowerCase()}?` }[lang];
  }
  return { te: 'ఈ నెలలో ఏ పంట వేయాలి?', hi: 'इस महीने कौन सी फसल लगाएँ?', en: 'Which crop should I grow this month?' }[lang];
}
