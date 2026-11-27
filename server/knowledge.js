// Krishi Vaani – offline crop knowledge base.
//
// This is the "expert-approved list" the app answers from. The AI (when a key
// is present) may only pick an entry from this list; it never invents sprays.
//
// Doses are common recommendations from Indian state agriculture university
// and ICAR advisories, written per litre of water and per acre (assuming about
// 200 litres of spray solution per acre). This is prototype data: before a
// real launch every entry must be reviewed by agriculture officers / KVKs.

export const SPRAY_LITRES_PER_ACRE = 200;

// ---------------------------------------------------------------------------
// Crops
// ---------------------------------------------------------------------------
export const CROPS = {
  chilli: {
    name: { te: 'మిరప', hi: 'मिर्च', en: 'Chilli' },
    kw: ['chilli', 'chili', 'chilly', 'mirchi', 'mirapa', 'మిరప', 'మిర్చి', 'మిరప్', 'मिर्च', 'मिर्ची'],
  },
  cotton: {
    name: { te: 'పత్తి', hi: 'कपास', en: 'Cotton' },
    kw: ['cotton', 'patti', 'pathi', 'పత్తి', 'ప్రత్తి', 'कपास', 'नरमा'],
  },
  paddy: {
    name: { te: 'వరి', hi: 'धान', en: 'Paddy' },
    kw: ['paddy', 'rice', 'vari', 'వరి', 'వడ్లు', 'ధాన్యం', 'धान', 'चावल'],
  },
  tomato: {
    name: { te: 'టమాటా', hi: 'टमाटर', en: 'Tomato' },
    kw: ['tomato', 'tamata', 'టమాటా', 'టమోటా', 'టమాట', 'టొమాటో', 'टमाटर'],
  },
  maize: {
    name: { te: 'మొక్కజొన్న', hi: 'मक्का', en: 'Maize' },
    kw: ['maize', 'corn', 'makka', 'mokkajonna', 'మొక్కజొన్న', 'మొక్క జొన్న', 'मक्का', 'मकई'],
  },
  groundnut: {
    name: { te: 'వేరుశనగ', hi: 'मूंगफली', en: 'Groundnut' },
    kw: ['groundnut', 'peanut', 'verusanaga', 'వేరుశనగ', 'వేరుశెనగ', 'मूंगफली', 'मूँगफली'],
  },
  redgram: {
    name: { te: 'కంది', hi: 'अरहर', en: 'Red gram' },
    kw: ['red gram', 'redgram', 'pigeon pea', 'pigeonpea', 'toor', 'arhar', 'kandi', 'కంది', 'కందులు', 'అరహర్', 'अरहर', 'तूर', 'तुअर'],
  },
  brinjal: {
    name: { te: 'వంకాయ', hi: 'बैंगन', en: 'Brinjal' },
    kw: ['brinjal', 'eggplant', 'aubergine', 'baingan', 'vankaya', 'vankai', 'వంకాయ', 'వంకాయలు', 'बैंगन'],
  },
  onion: {
    name: { te: 'ఉల్లి', hi: 'प्याज़', en: 'Onion' },
    kw: ['onion', 'onions', 'pyaz', 'pyaj', 'ulli', 'ullipaya', 'ఉల్లి', 'ఉల్లిపాయ', 'ఉల్లిగడ్డ', 'प्याज़', 'प्याज'],
  },
  bengalgram: {
    name: { te: 'శనగ', hi: 'चना', en: 'Bengal gram' },
    kw: ['bengal gram', 'bengalgram', 'chickpea', 'chick pea', 'chana', 'senaga', 'sanaga', 'శనగ', 'శెనగ', 'శనగలు', 'चना', 'चने'],
  },
  blackgram: {
    name: { te: 'మినుము', hi: 'उड़द', en: 'Black gram' },
    kw: ['black gram', 'blackgram', 'urad', 'urd', 'minumu', 'minumulu', 'మినుము', 'మినుములు', 'మినప', 'उड़द'],
  },
  greengram: {
    name: { te: 'పెసర', hi: 'मूंग', en: 'Green gram' },
    kw: ['green gram', 'greengram', 'moong', 'mung', 'pesara', 'pesalu', 'పెసర', 'పెసలు', 'పెసర్లు', 'मूंग', 'मूँग'],
  },
  sesame: {
    name: { te: 'నువ్వులు', hi: 'तिल', en: 'Sesame' },
    kw: ['sesame', 'gingelly', 'til', 'nuvvulu', 'nuvvula', 'నువ్వులు', 'నువ్వుల', 'तिल'],
  },
  sunflower: {
    name: { te: 'పొద్దుతిరుగుడు', hi: 'सूरजमुखी', en: 'Sunflower' },
    kw: ['sunflower', 'suryamukhi', 'poddu tirugudu', 'podduthirugudu', 'పొద్దుతిరుగుడు', 'పొద్దు తిరుగుడు', 'सूरजमुखी'],
  },
  jowar: {
    name: { te: 'జొన్న', hi: 'ज्वार', en: 'Jowar' },
    kw: ['jowar', 'sorghum', 'jonna', 'jonnalu', 'జొన్న', 'జొన్నలు', 'ज्वार'],
  },
  sugarcane: {
    name: { te: 'చెరకు', hi: 'गन्ना', en: 'Sugarcane' },
    kw: ['sugarcane', 'sugar cane', 'cane', 'cheruku', 'cheraku', 'చెరకు', 'చెరుకు', 'गन्ना', 'गन्ने', 'ईख'],
  },
};

// ---------------------------------------------------------------------------
// Symptom tags. Keywords are matched as substrings for Telugu / Hindi
// (so word stems catch different endings) and as whole words for English.
// ---------------------------------------------------------------------------
export const TAGS = {
  curl: {
    label: { te: 'ఆకులు ముడుచుకోవడం', hi: 'पत्ते मुड़ना', en: 'leaves curling' },
    kw: ['curl', 'curling', 'curled', 'crinkle', 'crinkled', 'twisted', 'ముడ', 'मुड़', 'मुड', 'सिकुड़', 'ऐंठ', 'mudu*', 'mudi*', 'mudat*', 'mudch*'],
  },
  curl_up: {
    label: { te: 'పైకి ముడత', hi: 'ऊपर की ओर मुड़ना', en: 'curling upward' },
    kw: ['upward', 'upwards', 'curl up', 'curling up', 'boat', 'పైకి', 'పడవ', 'ऊपर', 'नाव', 'paiki', 'paika', 'padava'],
  },
  curl_down: {
    label: { te: 'కిందికి ముడత', hi: 'नीचे की ओर मुड़ना', en: 'curling downward' },
    kw: ['downward', 'downwards', 'curl down', 'curling down', 'కిందికి', 'క్రిందికి', 'కిందకి', 'नीचे की ओर', 'नीचे मुड़', 'kindiki', 'krindiki', 'kindaki'],
  },
  insects: {
    label: { te: 'చిన్న పురుగులు', hi: 'छोटे कीड़े', en: 'small insects' },
    kw: ['insect', 'insects', 'bug', 'bugs', 'pest', 'tiny', 'పురుగు', 'పురుగులు', 'కీటక', 'कीड़े', 'कीड़ा', 'कीट', 'purugu*', 'purgu*'],
  },
  whitefly: {
    label: { te: 'తెల్ల దోమ', hi: 'सफेद मक्खी', en: 'white flies' },
    kw: ['whitefly', 'white fly', 'white flies', 'white insect', 'white insects', 'తెల్ల దోమ', 'తెల్లదోమ', 'తెల్ల పురుగు', 'తెల్లని పురుగు', 'सफेद मक्खी', 'सफ़ेद मक्खी', 'सफेद कीड़े', 'tella doma', 'telladoma', 'tella purugu*'],
  },
  green_insects: {
    label: { te: 'పచ్చ దోమ', hi: 'हरे कीड़े (तेला)', en: 'green hoppers' },
    kw: ['jassid', 'jassids', 'leafhopper', 'leaf hopper', 'green insect', 'green insects', 'green hopper', 'పచ్చ దోమ', 'పచ్చదోమ', 'పచ్చ పురుగు', 'हरा तेला', 'हरे कीड़े', 'जैसिड', 'pacha doma', 'pachha doma'],
  },
  brown_insects: {
    label: { te: 'సుడి దోమ (గోధుమ రంగు పురుగులు)', hi: 'भूरा फुदका', en: 'brown hoppers' },
    kw: ['planthopper', 'plant hopper', 'brown hopper', 'brown insect', 'brown insects', 'bph', 'hopper', 'సుడి దోమ', 'సుడిదోమ', 'గోధుమ', 'దోమ పోటు', 'भूरा फुदका', 'फुदका', 'भूरे कीड़े', 'sudi doma', 'sudidoma'],
  },
  base: {
    label: { te: 'మొక్క అడుగున పురుగులు', hi: 'पौधे के नीचे कीड़े', en: 'insects at plant base' },
    kw: ['base', 'bottom of the plant', 'near the water', 'మొదళ్ల', 'మొదలు', 'అడుగున', 'కుదురు', 'तने के पास', 'जड़ के पास', 'modalla*', 'adugu*'],
  },
  yellowing: {
    label: { te: 'పసుపు రంగు', hi: 'पीलापन', en: 'yellowing' },
    kw: ['yellow', 'yellowing', 'pale', 'పసుపు', 'పాలిపోయ', 'पीला', 'पीले', 'पीली', 'पीलापन', 'pasupu*'],
  },
  red_edges: {
    label: { te: 'ఆకు అంచులు ఎర్రబడటం', hi: 'पत्तों के किनारे लाल', en: 'red leaf edges' },
    kw: ['red', 'reddish', 'brick', 'ఎరుపు', 'ఎర్ర', 'ఎర్రబడ', 'लाल', 'लाली', 'erra*'],
  },
  spots: {
    label: { te: 'మచ్చలు', hi: 'धब्बे', en: 'spots' },
    kw: ['spot', 'spots', 'patch', 'patches', 'lesion', 'lesions', 'మచ్చ', 'धब्बे', 'धब्बा', 'दाग', 'macha*', 'machh*'],
  },
  ring_spots: {
    label: { te: 'వలయాల మచ్చలు', hi: 'छल्लेदार धब्बे', en: 'ring-shaped spots' },
    kw: ['ring', 'rings', 'concentric', 'target', 'వలయ', 'రింగ్', 'గుండ్రని మచ్చ', 'छल्ले', 'छल्लेदार', 'गोल धब्बे'],
  },
  eye_spots: {
    label: { te: 'కన్ను ఆకారపు మచ్చలు', hi: 'आँख जैसे धब्बे', en: 'eye-shaped spots' },
    kw: ['eye shaped', 'eye-shaped', 'spindle', 'diamond', 'grey centre', 'gray center', 'grey center', 'కన్ను', 'బూడిద', 'आंख', 'आँख', 'स्लेटी', 'धूसर'],
  },
  neck: {
    label: { te: 'కంకి మెడ విరగడం', hi: 'बाली की गर्दन टूटना', en: 'neck of earhead breaking' },
    kw: ['neck', 'neck rot', 'ear broken', 'panicle broken', 'మెడ', 'కంకి విరి', 'వెన్ను విరి', 'गर्दन', 'बाली टूट'],
  },
  wet_patches: {
    label: { te: 'నీటి తడి నల్ల మచ్చలు', hi: 'गीले काले धब्बे', en: 'dark water-soaked patches' },
    kw: ['water soaked', 'water-soaked', 'dark patch', 'dark patches', 'black patch', 'black patches', 'greasy', 'నీటి మచ్చ', 'నల్ల మచ్చ', 'నల్లని మచ్చ', 'తడి మచ్చ', 'काले धब्बे', 'गीले धब्बे', 'पानी जैसे'],
  },
  white_growth: {
    label: { te: 'తెల్లని బూజు', hi: 'सफेद फफूंद', en: 'white fungal growth' },
    kw: ['white growth', 'white powder', 'white fungus', 'fungus', 'mould', 'mold', 'బూజు', 'फफूंद', 'buju', 'boozu'],
  },
  sticky: {
    label: { te: 'జిగట / నల్లని మసి', hi: 'चिपचिपापन / काली फफूंद', en: 'sticky leaves / black sooty coat' },
    kw: ['sticky', 'honeydew', 'sooty', 'black coating', 'black mould', 'black mold', 'జిగట', 'జిగురు', 'మసి', 'నల్లని పొర', 'चिपचिप', 'कालिख', 'काली फफूंद', 'jigata*', 'jiguru'],
  },
  fruit: {
    label: { te: 'కాయలపై సమస్య', hi: 'फलों में समस्या', en: 'problem on fruits/bolls' },
    kw: ['fruit', 'fruits', 'pod', 'pods', 'boll', 'bolls', 'కాయ', 'फल', 'फली', 'टिंडे', 'टिंडा', 'kaya', 'kayalu', 'kaayalu'],
  },
  rot: {
    label: { te: 'కుళ్ళిపోవడం', hi: 'सड़न', en: 'rotting' },
    kw: ['rot', 'rotting', 'rotten', 'కుళ్ళ', 'కుళ్ల', 'కుళ్లు', 'सड़', 'सड़न', 'गल', 'kull*', 'kulli*'],
  },
  holes: {
    label: { te: 'రంధ్రాలు / తొలిచిన గుర్తులు', hi: 'छेद', en: 'holes / bored' },
    kw: ['hole', 'holes', 'bored', 'boring', 'borer', 'రంధ్ర', 'కన్నం', 'కన్నాలు', 'తొలచ', 'తొలుచు', 'తొలిచ', 'छेद', 'सुराख', 'randhra*', 'kannam*', 'kannalu', 'tolich*', 'toluch*'],
  },
  worm: {
    label: { te: 'గొంగళి పురుగు', hi: 'सुंडी / इल्ली', en: 'caterpillar / worm' },
    kw: ['worm', 'worms', 'caterpillar', 'caterpillars', 'larva', 'larvae', 'గొంగళి', 'లార్వా', 'సుంకు', 'सुंडी', 'इल्ली', 'लट', 'gongali*'],
  },
  pink: {
    label: { te: 'గులాబీ రంగు పురుగు', hi: 'गुलाबी सुंडी', en: 'pink worm' },
    kw: ['pink', 'గులాబీ', 'గులాబి', 'गुलाबी', 'gulabi'],
  },
  rosette: {
    label: { te: 'పూలు విచ్చుకోకపోవడం', hi: 'फूल नहीं खिलना', en: 'flowers not opening' },
    kw: ['rosette', 'flower not opening', 'flowers not opening', 'flowers closed', 'విచ్చుకో', 'గుడ్డి పూ', 'फूल नहीं खुल', 'फूल नहीं खिल', 'बंद फूल'],
  },
  dieback: {
    label: { te: 'కొమ్మల చివర్లు ఎండిపోవడం', hi: 'टहनियाँ ऊपर से सूखना', en: 'branch tips drying' },
    kw: ['dieback', 'die back', 'die-back', 'tips drying', 'branches drying', 'twigs drying', 'కొమ్మలు ఎండ', 'కొనలు ఎండ', 'కొమ్మ ఎండు', 'टहनियाँ सूख', 'डाल सूख'],
  },
  drying: {
    label: { te: 'ఎండిపోవడం', hi: 'सूखना', en: 'drying' },
    kw: ['dry', 'drying', 'dried', 'burnt', 'burning', 'scorched', 'ఎండి', 'ఎండు', 'మాడి', 'सूख', 'झुलस', 'जल गया', 'endi*', 'endu*', 'endipo*'],
  },
  round_patches: {
    label: { te: 'పొలంలో గుండ్రని సుడులుగా ఎండటం', hi: 'खेत में गोल घेरों में सूखना', en: 'round dried patches in the field' },
    kw: ['circle', 'circles', 'circular', 'round patch', 'round patches', 'hopper burn', 'hopperburn', 'గుండ్రంగా', 'సుడులు', 'సుడి', 'गोल घेरे', 'घेरों', 'गोल', 'gundranga', 'sudulu'],
  },
  dead_heart: {
    label: { te: 'మొవ్వు ఎండిపోవడం (డెడ్ హార్ట్)', hi: 'बीच की पत्ती सूखना (डेड हार्ट)', en: 'central shoot drying (dead heart)' },
    kw: ['dead heart', 'deadheart', 'central shoot', 'centre shoot', 'middle leaf', 'మొవ్వు', 'మధ్య ఆకు', 'డెడ్ హార్ట్', 'डेड हार्ट', 'बीच की पत्ती', 'गोभ'],
  },
  white_ear: {
    label: { te: 'తెల్ల కంకి (తాలు)', hi: 'सफेद खाली बाली', en: 'white empty earheads' },
    kw: ['white ear', 'white head', 'white heads', 'empty panicle', 'white panicle', 'chaffy', 'తెల్ల కంకి', 'తెల్ల వెన్ను', 'తాలు', 'सफेद बाली', 'खाली बाली'],
  },
  tip_yellow: {
    label: { te: 'ఆకు కొన నుండి పసుపు/ఎండటం', hi: 'पत्ती के सिरे से पीला/सूखना', en: 'yellowing from leaf tips' },
    kw: ['from the tip', 'leaf tip', 'leaf tips', 'tips', 'wavy', 'edges', 'కొన', 'అంచు', 'సిరే', 'सिरे', 'किनारे'],
  },
  stunted: {
    label: { te: 'చిన్న ఆకులు, మొక్క ఎదగకపోవడం', hi: 'छोटे पत्ते, पौधा न बढ़ना', en: 'small leaves, stunted plant' },
    kw: ['small leaves', 'stunted', 'not growing', 'short plant', 'bushy', 'చిన్న ఆకు', 'ఎదగడం లేదు', 'ఎదగట్లేదు', 'పెరగడం లేదు', 'గిడస', 'छोटे पत्ते', 'बौना', 'बढ़ नहीं', 'रुक गया', 'chinna akulu', 'edagadam ledu', 'peragadam ledu'],
  },
  frass: {
    label: { te: 'రంపపు పొట్టు లాంటి విసర్జన', hi: 'बुरादे जैसी बीट', en: 'sawdust-like droppings' },
    kw: ['sawdust', 'droppings', 'excreta', 'frass', 'రంపపు పొట్టు', 'విసర్జన', 'బురద పొడి', 'बुरादा', 'बुरादे', 'बीट'],
  },
  whorl: {
    label: { te: 'మధ్య సుడి ఆకుల్లో నష్టం', hi: 'गोभ (बीच की पत्तियों) में नुकसान', en: 'damage in the central whorl' },
    kw: ['whorl', 'central leaves', 'funnel', 'సుడి ఆకు', 'సుడిలో', 'గోభ', 'गोभ', 'बीच की पत्तियों'],
  },
  long_spots: {
    label: { te: 'పొడవైన సిగార్ ఆకారపు మచ్చలు', hi: 'लंबे सिगार जैसे धब्बे', en: 'long cigar-shaped spots' },
    kw: ['long spots', 'long grey spots', 'cigar', 'elongated', 'పొడవైన మచ్చ', 'పొడుగాటి మచ్చ', 'పొడవాటి మచ్చ', 'लंबे धब्बे', 'लम्बे धब्बे'],
  },
  webbing: {
    label: { te: 'పూలు, కాయలు గూడులా అల్లుకోవడం', hi: 'फूल-फलियों पर जाला', en: 'webbing on flowers and pods' },
    kw: ['web', 'webbing', 'webbed', 'silk', 'గూడు', 'గూళ్ళు', 'గూళ్లు', 'జాలం', 'जाला', 'जाले'],
  },
  wilting: {
    label: { te: 'మొక్కలు వాడిపోవడం', hi: 'पौधे मुरझाना', en: 'plants wilting' },
    kw: ['wilt', 'wilting', 'wilted', 'drooping', 'dying plants', 'వాడి', 'వాలిపో', 'వడలి', 'मुरझा', 'उकठा'],
  },
  thick_leaves: {
    label: { te: 'ఆకులు మందంగా, మెరుస్తూ', hi: 'पत्ते मोटे और चमकीले', en: 'thick, shiny leaves' },
    kw: ['thick', 'shiny', 'leathery', 'glossy', 'మందం', 'మెరుస్త', 'मोटे', 'चमकीले', 'चमक', 'mandam*', 'mandang*', 'merus*'],
  },
  silvery: {
    label: { te: 'ఆకులపై తెల్లని / వెండి చారలు', hi: 'पत्तों पर सफेद / चाँदी जैसी धारियाँ', en: 'silvery white streaks on leaves' },
    kw: ['silver', 'silvery', 'streak', 'streaks', 'white streaks', 'వెండి', 'చారలు', 'చారల', 'चांदी', 'चाँदी', 'धारियाँ', 'धारियां', 'धारी'],
  },
  purple: {
    label: { te: 'ఊదా రంగు మచ్చలు', hi: 'बैंगनी धब्बे', en: 'purple spots' },
    kw: ['purple', 'violet', 'ఊదా', 'बैंगनी'],
  },
  mosaic: {
    label: { te: 'పసుపు-ఆకుపచ్చ కలగలిసిన ఆకులు (మొజాయిక్)', hi: 'पीले-हरे चितकबरे पत्ते (मोज़ेक)', en: 'patchy yellow-green leaves (mosaic)' },
    kw: ['mosaic', 'mottled', 'patchy yellow', 'yellow patches', 'మొజాయిక్', 'పల్లాకు', 'చితకబర', 'चितकबर', 'मोज़ेक', 'मोजेक'],
  },
  flowers_leafy: {
    label: { te: 'పూలు ఆకుల్లా మారడం', hi: 'फूल पत्तियों जैसे बनना', en: 'flowers turning into leaves' },
    kw: ['phyllody', 'flowers like leaves', 'flowers turned into leaves', 'flowers turning into leaves', 'green flowers', 'flowers turning green', 'ఫిల్లోడి', 'పూలు ఆకుల్లా', 'ఆకుపచ్చ పూలు', 'వెర్రి తెగులు','फिलोडी', 'फूल पत्तियों', 'हरे फूल'],
  },
  red_inside: {
    label: { te: 'గడ లోపల ఎరుపు రంగు', hi: 'तने के अंदर लाल रंग', en: 'red inside the stem' },
    kw: ['red inside', 'inside is red', 'inside red', 'red rot', 'లోపల ఎర్ర', 'ఎర్ర కుళ్ళు', 'ఎర్ర కుళ్లు', 'అంతా ఎర్ర', 'अंदर से लाल', 'अंदर लाल', 'लाल सड़न'],
  },
};

// ---------------------------------------------------------------------------
// Problems. `match` = tag weights; `kw` = direct names of the problem
// (worth more than a single symptom). `severe` = always send to an expert.
// Spray `wait` = approximate days to wait before harvest (confirm on label).
// ---------------------------------------------------------------------------
export const PROBLEMS = [
  // ------------------------------ CHILLI ------------------------------
  {
    id: 'chilli_thrips',
    crop: 'chilli',
    name: { te: 'తామర పురుగులు (త్రిప్స్)', hi: 'थ्रिप्स (चुरड़ा कीट)', en: 'Thrips' },
    match: { curl: 2, curl_up: 4, insects: 2, thick_leaves: -2, curl_down: -4 },
    kw: ['thrips', 'తామర', 'త్రిప్స్', 'थ्रिप्स', 'चुरड़ा'],
    signs: {
      te: 'ఆకులు పడవ ఆకారంలో పైకి ముడుచుకుంటాయి. ఆకుల కింద, పూలలో చాలా చిన్న పురుగులు ఉంటాయి.',
      hi: 'पत्ते नाव की तरह ऊपर की ओर मुड़ते हैं। पत्तों के नीचे और फूलों में बहुत छोटे कीड़े होते हैं।',
      en: 'Leaves curl upward like a boat. Very tiny insects hide under the leaves and in flowers.',
    },
    steps: {
      te: ['ఎకరానికి 10 నీలం రంగు జిగట అట్టలు పెట్టండి.', 'ఒకే మందును వరుసగా రెండు సార్లు కొట్టకండి.'],
      hi: ['एक एकड़ में 10 नीले चिपचिपे ट्रैप लगाएँ।', 'एक ही दवा लगातार दो बार न छिड़कें।'],
      en: ['Put 10 blue sticky traps per acre.', 'Do not spray the same chemical twice in a row.'],
    },
    sprays: [
      { name: 'Fipronil 5% SC', perLitre: '2 ml', perAcre: '400 ml', wait: 7 },
      { name: 'Spinosad 45% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: 3 },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },
  {
    id: 'chilli_mites',
    crop: 'chilli',
    name: { te: 'నల్లి (పసుపు మైట్)', hi: 'पीली माइट (बरूथी)', en: 'Yellow mites' },
    match: { curl: 2, curl_down: 4, thick_leaves: 3, insects: 1, curl_up: -4 },
    kw: ['mite', 'mites', 'నల్లి', 'మైట్', 'माइट', 'बरूथी', 'मकड़ी'],
    signs: {
      te: 'ఆకులు కిందికి ముడుచుకుని, మందంగా, మెరుస్తూ ఉంటాయి. పురుగులు కంటికి కనిపించనంత చిన్నవి.',
      hi: 'पत्ते नीचे की ओर मुड़ते हैं, मोटे और चमकीले हो जाते हैं। कीट आँख से मुश्किल से दिखते हैं।',
      en: 'Leaves curl downward and become thick and shiny. The mites are almost too small to see.',
    },
    steps: {
      te: ['ఎక్కువగా దెబ్బతిన్న కొమ్మలను తుంచి నాశనం చేయండి.', 'పొలంలో తగినంత నీరు ఉంచండి — ఎండ ఒత్తిడిలో నల్లి పెరుగుతుంది.'],
      hi: ['ज़्यादा खराब टहनियाँ तोड़कर नष्ट करें।', 'खेत में नमी बनाए रखें — सूखे में माइट बढ़ती है।'],
      en: ['Pick off and destroy badly affected shoots.', 'Keep the field watered — mites grow fast in dry stress.'],
    },
    sprays: [
      { name: 'Spiromesifen 22.9% SC', perLitre: '1 ml', perAcre: '200 ml', wait: 7 },
      { name: 'Wettable Sulphur 80% WP', perLitre: '3 g', perAcre: '600 g', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },
  {
    id: 'chilli_leaf_curl_virus',
    crop: 'chilli',
    severe: true,
    name: { te: 'ఆకు ముడత వైరస్ తెగులు', hi: 'पत्ती मरोड़ वायरस', en: 'Leaf curl virus' },
    match: { stunted: 5, curl: 2, whitefly: 3, yellowing: 1 },
    kw: ['virus', 'leaf curl virus', 'వైరస్', 'ముడత తెగులు', 'वायरस', 'मरोड़'],
    signs: {
      te: 'ఆకులు చిన్నవిగా, ముడతలుగా, పాలిపోయి ఉంటాయి. మొక్క ఎదగదు. తెల్ల దోమ ఈ వైరస్‌ను వ్యాపింపజేస్తుంది.',
      hi: 'पत्ते छोटे, सिकुड़े और पीले होते हैं। पौधा बढ़ता नहीं। सफेद मक्खी यह वायरस फैलाती है।',
      en: 'Leaves become small, crinkled and pale, and the plant stops growing. Whitefly spreads this virus.',
    },
    steps: {
      te: ['వైరస్‌కు మందు లేదు. సోకిన మొక్కలను వెంటనే పీకి కాల్చివేయండి.', 'తెల్ల దోమ కోసం ఎకరానికి 10 పసుపు జిగట అట్టలు పెట్టండి.', 'తెల్ల దోమను అదుపు చేయడానికి మాత్రమే పిచికారీ చేయండి.'],
      hi: ['वायरस की कोई दवा नहीं है। संक्रमित पौधे तुरंत उखाड़कर नष्ट करें।', 'सफेद मक्खी के लिए एक एकड़ में 10 पीले चिपचिपे ट्रैप लगाएँ।', 'छिड़काव सिर्फ सफेद मक्खी रोकने के लिए करें।'],
      en: ['There is no medicine for the virus. Pull out and destroy infected plants early.', 'Put 10 yellow sticky traps per acre for whitefly.', 'Spray only to control the whitefly that spreads it.'],
    },
    sprays: [
      { name: 'Diafenthiuron 50% WP', perLitre: '1.2 g', perAcre: '240 g', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },
  {
    id: 'chilli_fruit_rot',
    crop: 'chilli',
    name: { te: 'కాయ కుళ్ళు, కొమ్మ ఎండు తెగులు', hi: 'फल सड़न और टहनी सूखना (एन्थ्रेक्नोज)', en: 'Fruit rot and die-back (anthracnose)' },
    match: { fruit: 2, rot: 4, spots: 2, dieback: 4, drying: 1, wet_patches: 1 },
    kw: ['anthracnose', 'fruit rot', 'కాయ కుళ్ళు', 'కాయ కుళ్లు', 'ఎన్త్రాక్నోస్', 'एन्थ्रेक्नोज', 'फल सड़न'],
    signs: {
      te: 'కాయలపై నల్లని లోతైన మచ్చలు వచ్చి కుళ్ళిపోతాయి. కొమ్మల చివర్లు పై నుండి కిందికి ఎండిపోతాయి.',
      hi: 'फलों पर काले धँसे हुए धब्बे बनते हैं और फल सड़ते हैं। टहनियाँ ऊपर से नीचे सूखती हैं।',
      en: 'Dark sunken spots appear on fruits and they rot. Branch tips dry from the top down.',
    },
    steps: {
      te: ['కుళ్ళిన కాయలు, ఎండిన కొమ్మలను ఏరి పొలం బయట నాశనం చేయండి.', 'పొలంలో నీరు నిలవకుండా చూడండి.'],
      hi: ['सड़े फल और सूखी टहनियाँ इकट्ठा करके खेत के बाहर नष्ट करें।', 'खेत में पानी जमा न होने दें।'],
      en: ['Collect rotten fruits and dried twigs and destroy them outside the field.', 'Do not let water stand in the field.'],
    },
    sprays: [
      { name: 'Azoxystrobin 23% SC', perLitre: '1 ml', perAcre: '200 ml', wait: 5 },
      { name: 'Propiconazole 25% EC', perLitre: '1 ml', perAcre: '200 ml', wait: 10 },
    ],
    organic: null,
  },

  // ------------------------------ COTTON ------------------------------
  {
    id: 'cotton_pink_bollworm',
    crop: 'cotton',
    name: { te: 'గులాబీ రంగు పురుగు', hi: 'गुलाबी सुंडी', en: 'Pink bollworm' },
    match: { pink: 5, rosette: 4, fruit: 2, holes: 3, worm: 2, rot: 1 },
    kw: ['pink bollworm', 'bollworm', 'గులాబీ రంగు పురుగు', 'గులాబీ పురుగు', 'गुलाबी सुंडी', 'गुलाबी इल्ली'],
    signs: {
      te: 'పూలు గులాబీ మొగ్గలా ముడుచుకుని విచ్చుకోవు. కాయల లోపల గులాబీ రంగు పురుగులు ఉండి దూదిని, గింజలను పాడుచేస్తాయి.',
      hi: 'फूल गुलाब की कली की तरह बंद रहते हैं। टिंडों के अंदर गुलाबी सुंडी रुई और बीज खराब करती है।',
      en: 'Flowers stay twisted shut like a rose bud. Pink larvae inside the bolls damage the lint and seeds.',
    },
    steps: {
      te: ['ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టి పురుగును గమనించండి.', 'ముడుచుకున్న పూలు, దెబ్బతిన్న కాయలు ఏరి నాశనం చేయండి.', 'పంట తర్వాత పత్తి కట్టెలను పొలంలో ఉంచకండి.'],
      hi: ['निगरानी के लिए एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'बंद फूल और खराब टिंडे तोड़कर नष्ट करें।', 'फसल के बाद कपास की लकड़ियाँ खेत में न छोड़ें।'],
      en: ['Put 4 pheromone traps per acre to watch the moths.', 'Pick and destroy twisted flowers and damaged bolls.', 'After harvest, do not leave cotton stalks in the field.'],
    },
    sprays: [
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
      { name: 'Profenofos 50% EC', perLitre: '2 ml', perAcre: '400 ml', wait: null },
    ],
    organic: null,
  },
  {
    id: 'cotton_whitefly',
    crop: 'cotton',
    name: { te: 'తెల్ల దోమ', hi: 'सफेद मक्खी', en: 'Whitefly' },
    match: { whitefly: 5, sticky: 4, yellowing: 2, insects: 1 },
    kw: ['whitefly', 'white fly', 'తెల్ల దోమ', 'తెల్లదోమ', 'सफेद मक्खी'],
    signs: {
      te: 'ఆకుల కింద తెల్లని చిన్న ఈగలు ఎగురుతాయి. ఆకులు జిగటగా మారి, నల్లని మసి పొర వస్తుంది, ఆకులు పసుపు రంగుకు మారుతాయి.',
      hi: 'पत्तों के नीचे छोटी सफेद मक्खियाँ उड़ती हैं। पत्ते चिपचिपे होकर काले पड़ते हैं और पीले हो जाते हैं।',
      en: 'Tiny white flies rise from under the leaves. Leaves turn sticky, get a black sooty coat and turn yellow.',
    },
    steps: {
      te: ['ఎకరానికి 10 పసుపు జిగట అట్టలు పెట్టండి.', 'సింథటిక్ పైరిథ్రాయిడ్ మందులు కొట్టకండి — అవి తెల్ల దోమను ఇంకా పెంచుతాయి.'],
      hi: ['एक एकड़ में 10 पीले चिपचिपे ट्रैप लगाएँ।', 'सिंथेटिक पाइरेथ्रॉइड दवाएँ न छिड़कें — इनसे सफेद मक्खी और बढ़ती है।'],
      en: ['Put 10 yellow sticky traps per acre.', 'Avoid synthetic pyrethroid sprays — they make whitefly worse.'],
    },
    sprays: [
      { name: 'Flonicamid 50% WG', perLitre: '0.3 g', perAcre: '60 g', wait: null },
      { name: 'Diafenthiuron 50% WP', perLitre: '1.2 g', perAcre: '240 g', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },
  {
    id: 'cotton_jassid',
    crop: 'cotton',
    name: { te: 'పచ్చ దోమ (జాసిడ్)', hi: 'हरा तेला (जैसिड)', en: 'Jassids (leafhoppers)' },
    match: { green_insects: 5, red_edges: 4, curl_down: 2, curl: 1, yellowing: 1, insects: 1 },
    kw: ['jassid', 'jassids', 'leafhopper', 'పచ్చ దోమ', 'పచ్చదోమ', 'జాసిడ్', 'हरा तेला', 'जैसिड'],
    signs: {
      te: 'ఆకు అంచులు మొదట పసుపుగా, తర్వాత ఎర్రగా మారి కిందికి ముడుచుకుంటాయి. ఆకుల కింద పచ్చని చిన్న పురుగులు పక్కకి నడుస్తాయి.',
      hi: 'पत्तों के किनारे पहले पीले फिर लाल होकर नीचे मुड़ते हैं। पत्तों के नीचे छोटे हरे कीड़े तिरछे चलते हैं।',
      en: 'Leaf edges turn yellow, then red, and cup downward. Small green insects walk sideways under the leaves.',
    },
    steps: {
      te: ['ఆకుకు 2 కంటే ఎక్కువ పురుగులు కనిపిస్తేనే మందు కొట్టండి.', 'అవసరానికి మించి యూరియా వేయకండి.'],
      hi: ['प्रति पत्ती 2 से ज़्यादा कीड़े दिखें तभी छिड़काव करें।', 'ज़रूरत से ज़्यादा यूरिया न डालें।'],
      en: ['Spray only if you see more than 2 insects per leaf.', 'Do not add more urea than needed.'],
    },
    sprays: [
      { name: 'Flonicamid 50% WG', perLitre: '0.3 g', perAcre: '60 g', wait: null },
      { name: 'Thiamethoxam 25% WG', perLitre: '0.2 g', perAcre: '40 g', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },

  // ------------------------------ PADDY ------------------------------
  {
    id: 'paddy_bph',
    crop: 'paddy',
    name: { te: 'సుడి దోమ (దోమ పోటు)', hi: 'भूरा फुदका (BPH)', en: 'Brown planthopper (hopper burn)' },
    match: { brown_insects: 5, round_patches: 4, base: 3, drying: 2, insects: 1 },
    kw: ['brown planthopper', 'planthopper', 'bph', 'hopper burn', 'సుడి దోమ', 'సుడిదోమ', 'దోమ పోటు', 'भूरा फुदका'],
    signs: {
      te: 'పొలంలో గుండ్రని సుడులుగా మొక్కలు ఎండి కాలిపోయినట్లు కనిపిస్తాయి. మొక్కల మొదళ్ల దగ్గర నీటి పైన గోధుమ రంగు పురుగులు గుంపులుగా ఉంటాయి.',
      hi: 'खेत में गोल घेरों में पौधे जले हुए जैसे सूखते हैं। पौधों के तने के पास पानी के ऊपर भूरे कीड़े झुंड में होते हैं।',
      en: 'Plants dry in round patches as if burnt. Brown insects crowd at the base of the plants, just above the water.',
    },
    steps: {
      te: ['3–4 రోజులు పొలంలో నీరు తీసివేయండి.', 'ప్రతి 2 మీటర్లకు ఒక కాలిబాట (పాయ) తీయండి.', 'అదనపు యూరియా ఆపండి. మందును మొక్కల మొదళ్లకు తగిలేలా కొట్టండి.'],
      hi: ['3–4 दिन खेत से पानी निकाल दें।', 'हर 2 मीटर पर पैदल रास्ता बनाएँ ताकि हवा लगे।', 'अतिरिक्त यूरिया बंद करें। दवा पौधों के तने पर छिड़कें।'],
      en: ['Drain the field for 3–4 days.', 'Make walking alleys every 2 metres so air reaches the base.', 'Stop extra urea. Spray at the base of the plants, not on top.'],
    },
    sprays: [
      { name: 'Pymetrozine 50% WG', perLitre: '0.6 g', perAcre: '120 g', wait: null },
      { name: 'Dinotefuran 20% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
    ],
    organic: null,
  },
  {
    id: 'paddy_blast',
    crop: 'paddy',
    name: { te: 'అగ్గి తెగులు', hi: 'ब्लास्ट (झोंका रोग)', en: 'Blast' },
    match: { eye_spots: 5, neck: 4, spots: 2, drying: 1 },
    kw: ['blast', 'అగ్గి తెగులు', 'అగ్గి', 'ब्लास्ट', 'झोंका'],
    signs: {
      te: 'ఆకులపై కన్ను ఆకారంలో, మధ్యలో బూడిద రంగు, అంచులు గోధుమ రంగు మచ్చలు వస్తాయి. కంకి మెడ నల్లబడి విరిగిపోతుంది.',
      hi: 'पत्तों पर आँख जैसे धब्बे बनते हैं — बीच में स्लेटी, किनारे भूरे। बाली की गर्दन काली होकर टूट जाती है।',
      en: 'Eye-shaped spots with a grey centre and brown edge appear on leaves. The neck of the earhead turns black and breaks.',
    },
    steps: {
      te: ['నత్రజని (యూరియా) ఎక్కువగా వేయకండి.', 'మబ్బు, మంచు వాతావరణంలో పొలాన్ని తరచూ పరిశీలించండి.'],
      hi: ['नाइट्रोजन (यूरिया) ज़्यादा न डालें।', 'बादल और ओस वाले मौसम में खेत बार-बार देखें।'],
      en: ['Do not over-apply nitrogen (urea).', 'Check the field often in cloudy, dewy weather.'],
    },
    sprays: [
      { name: 'Tricyclazole 75% WP', perLitre: '0.6 g', perAcre: '120 g', wait: null },
      { name: 'Isoprothiolane 40% EC', perLitre: '1.5 ml', perAcre: '300 ml', wait: null },
    ],
    organic: null,
  },
  {
    id: 'paddy_stem_borer',
    crop: 'paddy',
    name: { te: 'కాండం తొలుచు పురుగు', hi: 'तना छेदक', en: 'Stem borer' },
    match: { dead_heart: 5, white_ear: 5, holes: 2, worm: 2, drying: 1 },
    kw: ['stem borer', 'కాండం తొలుచు', 'కాండం తొలిచే', 'तना छेदक'],
    signs: {
      te: 'పిలక దశలో మధ్య ఆకు (మొవ్వు) ఎండిపోతుంది — లాగితే సులభంగా వస్తుంది. కంకి దశలో తెల్లని తాలు కంకులు వస్తాయి.',
      hi: 'कल्ले की अवस्था में बीच की पत्ती सूख जाती है और खींचने पर निकल आती है। बाली की अवस्था में सफेद खाली बालियाँ आती हैं।',
      en: 'At tillering the central shoot dries and pulls out easily (dead heart). At earhead stage, white empty earheads appear.',
    },
    steps: {
      te: ['ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'నాట్లకు ముందు నారు కొనలు తుంచి గుడ్ల సముదాయాలను నాశనం చేయండి.'],
      hi: ['एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'रोपाई से पहले पौध के सिरे काटकर अंडों के झुंड नष्ट करें।'],
      en: ['Put 4 pheromone traps per acre.', 'Before transplanting, clip seedling tips to remove egg masses.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null },
      { name: 'Cartap hydrochloride 4% G (granules)', perLitre: null, perAcre: '8 kg', wait: null },
    ],
    organic: null,
  },
  {
    id: 'paddy_blb',
    crop: 'paddy',
    severe: true,
    name: { te: 'ఎండాకు తెగులు (బాక్టీరియా)', hi: 'जीवाणु झुलसा रोग', en: 'Bacterial leaf blight' },
    match: { tip_yellow: 5, yellowing: 2, drying: 2 },
    kw: ['bacterial leaf blight', 'blight', 'blb', 'ఎండాకు తెగులు', 'ఎండాకు', 'झुलसा'],
    signs: {
      te: 'ఆకు కొన నుండి అంచుల వెంబడి పసుపు రంగు అలలుగా కిందికి ఎండిపోతుంది. ఉదయం ఆకులపై పసుపు బిందువులు కనిపించవచ్చు.',
      hi: 'पत्ती के सिरे से किनारों के साथ लहरदार पीलापन नीचे की ओर बढ़ता है और पत्ती सूखती है।',
      en: 'Yellow wavy drying starts at the leaf tip and moves down along the edges. Yellow droplets may show in the morning.',
    },
    steps: {
      te: ['ఈ తెగులుకు నమ్మదగిన పిచికారీ మందు లేదు.', 'పొలంలో నీరు తీసి, కొన్ని రోజులు ఆరనివ్వండి.', 'యూరియా వేయడం ఆపండి. తెగులు పొలం నుండి నీరు మీ పొలంలోకి రానివ్వకండి.'],
      hi: ['इस रोग की कोई भरोसेमंद छिड़काव दवा नहीं है।', 'खेत से पानी निकालें और कुछ दिन सूखने दें।', 'यूरिया बंद करें। रोगी खेत का पानी अपने खेत में न आने दें।'],
      en: ['There is no reliable spray for this disease.', 'Drain the field and let it dry for a few days.', 'Stop urea. Do not let water flow in from infected fields.'],
    },
    sprays: [],
    organic: null,
  },

  // ------------------------------ TOMATO ------------------------------
  {
    id: 'tomato_fruit_borer',
    crop: 'tomato',
    name: { te: 'కాయ తొలుచు పురుగు', hi: 'फल छेदक', en: 'Fruit borer' },
    match: { fruit: 2, holes: 5, worm: 3, rot: 1 },
    kw: ['fruit borer', 'helicoverpa', 'కాయ తొలుచు', 'కాయ తొలిచే', 'फल छेदक'],
    signs: {
      te: 'కాయలకు గుండ్రని రంధ్రాలు ఉంటాయి. పచ్చని గొంగళి పురుగు సగం శరీరం కాయ లోపల, సగం బయట ఉంటుంది.',
      hi: 'फलों में गोल छेद होते हैं। हरी सुंडी आधी फल के अंदर और आधी बाहर दिखती है।',
      en: 'Fruits have round holes. A green caterpillar sits with half its body inside the fruit.',
    },
    steps: {
      te: ['తొలిచిన కాయలు ఏరి నాశనం చేయండి.', 'ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'పొలం చుట్టూ బంతి మొక్కలను ఎర పంటగా వేయండి.'],
      hi: ['छेद वाले फल तोड़कर नष्ट करें।', 'एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'खेत के चारों ओर गेंदे को फँसाऊ फसल के रूप में लगाएँ।'],
      en: ['Pick and destroy bored fruits.', 'Put 4 pheromone traps per acre.', 'Grow marigold around the field as a trap crop.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: 3 },
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: 5 },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'tomato_early_blight',
    crop: 'tomato',
    name: { te: 'ఆకు మచ్చ తెగులు (ఎర్లీ బ్లైట్)', hi: 'अगेती झुलसा', en: 'Early blight' },
    match: { ring_spots: 5, spots: 2, yellowing: 1, drying: 1 },
    kw: ['early blight', 'ఎర్లీ బ్లైట్', 'ఆకు మచ్చ తెగులు', 'अगेती झुलसा'],
    signs: {
      te: 'కింది పాత ఆకులపై గోధుమ రంగులో వలయాలు వలయాలుగా (గురి గుర్తులా) మచ్చలు వస్తాయి. చుట్టూ ఆకు పసుపుగా మారుతుంది.',
      hi: 'नीचे के पुराने पत्तों पर भूरे छल्लेदार (निशाने जैसे) धब्बे बनते हैं, आसपास पत्ता पीला हो जाता है।',
      en: 'Brown spots with rings like a target appear on the older lower leaves, with yellowing around them.',
    },
    steps: {
      te: ['మచ్చలున్న కింది ఆకులను తీసివేయండి.', 'పైనుండి నీరు చల్లకండి — మొదళ్లకు మాత్రమే పెట్టండి.'],
      hi: ['धब्बे वाले नीचे के पत्ते हटा दें।', 'ऊपर से पानी न डालें — सिर्फ जड़ों में दें।'],
      en: ['Remove the spotted lower leaves.', 'Do not water from above — water only at the roots.'],
    },
    sprays: [
      { name: 'Mancozeb 75% WP', perLitre: '2.5 g', perAcre: '500 g', wait: 5 },
      { name: 'Azoxystrobin 23% SC', perLitre: '1 ml', perAcre: '200 ml', wait: 5 },
    ],
    organic: null,
  },
  {
    id: 'tomato_late_blight',
    crop: 'tomato',
    severe: true,
    name: { te: 'ఆకు ఎండు తెగులు (లేట్ బ్లైట్)', hi: 'पछेती झुलसा', en: 'Late blight' },
    match: { wet_patches: 5, white_growth: 4, rot: 1, drying: 1, spots: 1 },
    kw: ['late blight', 'లేట్ బ్లైట్', 'ఆకు ఎండు తెగులు', 'पछेती झुलसा'],
    signs: {
      te: 'ఆకులపై, కాయలపై నీటిలో నానినట్లు నల్లని పెద్ద మచ్చలు వస్తాయి. ఆకు కింద తెల్లని బూజు ఉంటుంది. చల్లని, తడి వాతావరణంలో వేగంగా వ్యాపిస్తుంది.',
      hi: 'पत्तों और फलों पर पानी से भीगे जैसे बड़े काले धब्बे बनते हैं, पत्ती के नीचे सफेद फफूंद होती है। ठंडे, गीले मौसम में तेज़ी से फैलता है।',
      en: 'Large dark water-soaked patches on leaves and fruits, with white growth underneath. Spreads very fast in cool, wet weather.',
    },
    steps: {
      te: ['సోకిన మొక్కలను వెంటనే తీసి పొలం బయట నాశనం చేయండి.', 'ఈ తెగులు 2–3 రోజుల్లో పొలమంతా పాకుతుంది — ఈ రోజే నిపుణుడిని సంప్రదించండి.'],
      hi: ['संक्रमित पौधे तुरंत हटाकर खेत के बाहर नष्ट करें।', 'यह रोग 2–3 दिन में पूरे खेत में फैल सकता है — आज ही विशेषज्ञ से बात करें।'],
      en: ['Remove infected plants at once and destroy them outside the field.', 'This can spread across the field in 2–3 days — talk to an expert today.'],
    },
    sprays: [
      { name: 'Metalaxyl 8% + Mancozeb 64% WP', perLitre: '2.5 g', perAcre: '500 g', wait: 7 },
    ],
    organic: null,
  },
  {
    id: 'tomato_leaf_curl_virus',
    crop: 'tomato',
    severe: true,
    name: { te: 'ఆకు ముడత వైరస్ తెగులు', hi: 'पत्ती मरोड़ वायरस', en: 'Leaf curl virus' },
    match: { stunted: 5, curl: 2, whitefly: 3, yellowing: 1 },
    kw: ['virus', 'leaf curl virus', 'వైరస్', 'ముడత తెగులు', 'वायरस', 'मरोड़'],
    signs: {
      te: 'ఆకులు చిన్నవిగా, పైకి ముడుచుకుని, పసుపు అంచులతో ఉంటాయి. మొక్క పొట్టిగా గుబురుగా ఉండి కాయలు కాయదు. తెల్ల దోమ వ్యాపింపజేస్తుంది.',
      hi: 'पत्ते छोटे, ऊपर की ओर मुड़े और पीले किनारों वाले होते हैं। पौधा बौना और झाड़ीदार होकर फल नहीं देता। सफेद मक्खी फैलाती है।',
      en: 'Leaves are small, cupped upward with yellow edges. The plant stays short and bushy and sets little fruit. Whitefly spreads it.',
    },
    steps: {
      te: ['వైరస్‌కు మందు లేదు. సోకిన మొక్కలను వెంటనే పీకి నాశనం చేయండి.', 'ఎకరానికి 10 పసుపు జిగట అట్టలు పెట్టండి.', 'తెల్ల దోమను అదుపు చేయడానికి మాత్రమే పిచికారీ చేయండి.'],
      hi: ['वायरस की कोई दवा नहीं है। संक्रमित पौधे तुरंत उखाड़कर नष्ट करें।', 'एक एकड़ में 10 पीले चिपचिपे ट्रैप लगाएँ।', 'छिड़काव सिर्फ सफेद मक्खी रोकने के लिए करें।'],
      en: ['There is no medicine for the virus. Pull out and destroy infected plants early.', 'Put 10 yellow sticky traps per acre.', 'Spray only to control the whitefly that spreads it.'],
    },
    sprays: [
      { name: 'Diafenthiuron 50% WP', perLitre: '1.2 g', perAcre: '240 g', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },

  // ------------------------------ MAIZE ------------------------------
  {
    id: 'maize_fall_armyworm',
    crop: 'maize',
    name: { te: 'కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్)', hi: 'फॉल आर्मीवर्म (सैनिक कीट)', en: 'Fall armyworm' },
    match: { frass: 4, whorl: 4, holes: 3, worm: 3 },
    kw: ['armyworm', 'fall armyworm', 'కత్తెర పురుగు', 'ఆర్మీవార్మ్', 'फॉल आर्मीवर्म', 'सैनिक कीट'],
    signs: {
      te: 'ఆకులలో, మధ్య సుడిలో చిరిగినట్లు రంధ్రాలు, రంపపు పొట్టు లాంటి విసర్జన. పురుగు తలపై తలకిందుల Y గుర్తు ఉంటుంది.',
      hi: 'पत्तियों और गोभ में फटे हुए छेद, बुरादे जैसी बीट। सुंडी के सिर पर उल्टा Y निशान होता है।',
      en: 'Ragged holes in the leaves and the central whorl, with sawdust-like droppings. The caterpillar has an upside-down Y mark on its head.',
    },
    steps: {
      te: ['ఉదయాన్నే సుడులను గమనించండి; కొత్త నష్టం కనిపిస్తే వెంటనే చర్య తీసుకోండి.', 'ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'మందు ఆకుల పైన కాకుండా సుడిలో పడేలా కొట్టండి.'],
      hi: ['सुबह-सुबह गोभ देखें; नया नुकसान दिखे तो तुरंत उपाय करें।', 'एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'दवा पत्तों के ऊपर नहीं, गोभ के अंदर डालें।'],
      en: ['Check the whorls early in the morning; act as soon as you see fresh damage.', 'Put 4 pheromone traps per acre.', 'Spray into the whorl, not just on top of the leaves.'],
    },
    sprays: [
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.4 ml', perAcre: '80 ml', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'maize_turcicum_blight',
    crop: 'maize',
    name: { te: 'ఆకు ఎండు తెగులు (టర్సికం)', hi: 'पत्ती झुलसा (टर्सिकम)', en: 'Turcicum leaf blight' },
    match: { long_spots: 5, spots: 2, drying: 1 },
    kw: ['turcicum', 'leaf blight', 'టర్సికం', 'टर्सिकम', 'झुलसा'],
    signs: {
      te: 'ఆకులపై పొడవైన, సిగార్ ఆకారపు బూడిద-ఆకుపచ్చ నుండి గోధుమ రంగు మచ్చలు; కింది ఆకుల నుండి మొదలవుతాయి.',
      hi: 'पत्तियों पर लंबे, सिगार जैसे स्लेटी-हरे से भूरे धब्बे; नीचे की पत्तियों से शुरू होते हैं।',
      en: 'Long, cigar-shaped grey-green to brown spots on the leaves, starting from the lower leaves.',
    },
    steps: {
      te: ['ఎక్కువగా సోకిన కింది ఆకులను తీసి నాశనం చేయండి.', 'వచ్చే సీజన్‌లో తట్టుకునే హైబ్రిడ్ వాడండి, పంట మార్పిడి చేయండి.'],
      hi: ['ज़्यादा संक्रमित नीचे की पत्तियाँ हटाकर नष्ट करें।', 'अगले मौसम में रोग-रोधी हाइब्रिड लगाएँ और फसल चक्र अपनाएँ।'],
      en: ['Remove and destroy badly infected lower leaves.', 'Next season, use a resistant hybrid and rotate crops.'],
    },
    sprays: [
      { name: 'Mancozeb 75% WP', perLitre: '2.5 g', perAcre: '500 g', wait: null },
      { name: 'Propiconazole 25% EC', perLitre: '1 ml', perAcre: '200 ml', wait: null },
    ],
    organic: null,
  },

  // ------------------------------ GROUNDNUT ------------------------------
  {
    id: 'groundnut_tikka',
    crop: 'groundnut',
    name: { te: 'ఆకు మచ్చ తెగులు (టిక్కా)', hi: 'टिक्का रोग (पत्ती धब्बा)', en: 'Tikka leaf spot' },
    match: { spots: 4, yellowing: 2, ring_spots: 1, drying: 1 },
    kw: ['tikka', 'leaf spot', 'టిక్కా', 'टिक्का'],
    signs: {
      te: 'ఆకులపై గుండ్రని ముదురు గోధుమ నుండి నల్లని మచ్చలు, చుట్టూ పసుపు వలయం; ఆకులు ముందే ఎండి రాలిపోతాయి.',
      hi: 'पत्तियों पर गोल गहरे भूरे से काले धब्बे, अक्सर पीले घेरे के साथ; पत्तियाँ जल्दी सूखकर गिरती हैं।',
      en: 'Round dark brown to black spots on the leaves, often with a yellow ring. Leaves dry and fall early.',
    },
    steps: {
      te: ['కోత తర్వాత పంట అవశేషాలను తీసివేయండి.', 'అదే పొలంలో వచ్చే సీజన్ మళ్ళీ వేరుశనగ వేయకండి.'],
      hi: ['कटाई के बाद फसल के अवशेष हटाएँ।', 'अगले मौसम उसी खेत में फिर मूंगफली न बोएँ।'],
      en: ['Remove crop leftovers after harvest.', 'Do not sow groundnut again in the same field next season.'],
    },
    sprays: [
      { name: 'Hexaconazole 5% EC', perLitre: '2 ml', perAcre: '400 ml', wait: null },
      { name: 'Carbendazim 12% + Mancozeb 63% WP', perLitre: '2 g', perAcre: '400 g', wait: null },
    ],
    organic: null,
  },
  {
    id: 'groundnut_spodoptera',
    crop: 'groundnut',
    name: { te: 'పొగాకు లద్దె పురుగు', hi: 'तंबाकू इल्ली (स्पोडोप्टेरा)', en: 'Tobacco caterpillar (Spodoptera)' },
    match: { holes: 4, worm: 3, frass: 1 },
    kw: ['spodoptera', 'tobacco caterpillar', 'లద్దె పురుగు', 'పొగాకు లద్దె', 'तंबाकू इल्ली', 'स्पोडोप्टेरा'],
    signs: {
      te: 'ఆకులు రంధ్రాలుగా లేదా ఈనెలు మాత్రమే మిగిలేలా తినేస్తాయి, తరచూ రాత్రిపూట; పగలు పురుగులు మట్టిలో దాక్కుంటాయి.',
      hi: 'पत्तियाँ छेद होकर या सिर्फ़ नसें बचने तक खाई जाती हैं, अक्सर रात में; दिन में इल्लियाँ मिट्टी में छिपती हैं।',
      en: 'Leaves are eaten into holes or down to the veins, often overnight. The caterpillars hide in the soil during the day.',
    },
    steps: {
      te: ['ఆకులపై గుడ్ల సముదాయాలు, చిన్న పురుగులను ఏరి నాశనం చేయండి.', 'ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'పురుగులు బయటకు వచ్చే సాయంత్రం సమయంలో పిచికారీ చేయండి.'],
      hi: ['पत्तियों पर अंडों के झुंड और छोटी इल्लियाँ इकट्ठा करके नष्ट करें।', 'एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'शाम को छिड़काव करें, जब इल्लियाँ बाहर आती हैं।'],
      en: ['Collect and destroy egg masses and young caterpillars on the leaves.', 'Put 4 pheromone traps per acre.', 'Spray in the evening, when the caterpillars come out.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null },
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },

  // ------------------------------ RED GRAM ------------------------------
  {
    id: 'redgram_pod_borer',
    crop: 'redgram',
    name: { te: 'కాయ తొలుచు పురుగు', hi: 'फली छेदक', en: 'Pod borer' },
    match: { holes: 4, worm: 3, fruit: 2, webbing: 4 },
    kw: ['pod borer', 'helicoverpa', 'maruca', 'కాయ తొలుచు', 'కాయ తొలిచే', 'फली छेदक'],
    signs: {
      te: 'కాయలకు గుండ్రని రంధ్రాలు, లోపల లేదా సగం బయట పురుగులు; పూలు, కాయలు గూడులా అల్లుకుపోవచ్చు.',
      hi: 'फलियों में गोल छेद, अंदर या आधी बाहर इल्लियाँ; फूल और फलियाँ जाले से जुड़ सकती हैं।',
      en: 'Round holes in the pods with caterpillars inside or half out. Flowers and pods may be webbed together.',
    },
    steps: {
      te: ['ఎకరానికి 4 లింగాకర్షక బుట్టలు, 20 పక్షి స్థావరాలు పెట్టండి.', 'పిచికారీకి ముందు మొక్కలను గుడ్డపై దులిపి పురుగులను లెక్కించండి.'],
      hi: ['एक एकड़ में 4 फेरोमोन ट्रैप और 20 पक्षी ठिकाने लगाएँ।', 'छिड़काव से पहले पौधों को कपड़े पर झाड़कर इल्लियाँ गिनें।'],
      en: ['Put 4 pheromone traps and 20 bird perches per acre.', 'Before spraying, shake plants over a cloth to count the caterpillars.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null },
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'redgram_wilt',
    crop: 'redgram',
    severe: true,
    name: { te: 'ఎండు తెగులు (విల్ట్)', hi: 'उकठा रोग (विल्ट)', en: 'Fusarium wilt' },
    match: { wilting: 5, drying: 2, yellowing: 1 },
    kw: ['fusarium', 'విల్ట్', 'ఎండు తెగులు', 'उकठा', 'विल्ट'],
    signs: {
      te: 'నేలలో తేమ ఉన్నా మొక్కలు అక్కడక్కడ వాడి ఎండిపోతాయి; కాండం చీల్చితే లోపల గోధుమ రంగు చారలు కనిపిస్తాయి.',
      hi: 'मिट्टी में नमी होने पर भी पौधे जगह-जगह मुरझाकर सूखते हैं; तना चीरने पर अंदर भूरी धारियाँ दिखती हैं।',
      en: 'Plants wilt and dry in patches even though the soil is moist. Split the stem and you see brown streaks inside.',
    },
    steps: {
      te: ['విల్ట్‌కు పిచికారీ మందు లేదు. వాడిన మొక్కలను పీకి కాల్చివేయండి.', 'వచ్చే సీజన్ తట్టుకునే రకం వాడండి, విత్తనాన్ని ట్రైకోడెర్మాతో (కిలో విత్తనానికి 4 గ్రా) శుద్ధి చేయండి.', 'జొన్న వంటి పంటలతో పంట మార్పిడి చేయండి.'],
      hi: ['उकठा की कोई छिड़काव दवा नहीं है। मुरझाए पौधे उखाड़कर जला दें।', 'अगले मौसम रोग-रोधी किस्म लगाएँ और बीज को ट्राइकोडर्मा (4 ग्राम प्रति किलो बीज) से उपचारित करें।', 'ज्वार जैसी फसलों के साथ फसल चक्र अपनाएँ।'],
      en: ['No spray can cure wilt. Pull out and burn wilted plants.', 'Next season, use a wilt-resistant variety and treat the seed with Trichoderma (4 g per kg of seed).', 'Rotate with jowar or another non-pulse crop.'],
    },
    sprays: [],
    organic: null,
  },

  // ------------------------------ BRINJAL ------------------------------
  {
    id: 'brinjal_fruit_borer',
    crop: 'brinjal',
    name: { te: 'కొమ్మ, కాయ తొలుచు పురుగు', hi: 'तना एवं फल छेदक', en: 'Shoot and fruit borer' },
    match: { holes: 4, dieback: 4, fruit: 2, worm: 2, wilting: 1 },
    kw: ['fruit borer', 'shoot borer', 'shoot and fruit borer', 'కాయ తొలుచు', 'కొమ్మ తొలుచు', 'फल छेदक', 'तना छेदक'],
    signs: {
      te: 'లేత కొమ్మల చివర్లు వాడి వాలిపోతాయి. కాయలకు చిన్న రంధ్రాలు, లోపల తెల్లని-గులాబీ రంగు పురుగు, విసర్జన ఉంటాయి.',
      hi: 'नई टहनियों के सिरे मुरझाकर लटक जाते हैं। फलों में छोटे छेद, अंदर सफेद-गुलाबी सुंडी और बीट होती है।',
      en: 'Tender shoot tips wilt and droop. Fruits have small holes, with a pinkish-white caterpillar and droppings inside.',
    },
    steps: {
      te: ['వాడిన కొమ్మ చివర్లు, రంధ్రాలున్న కాయలను వారానికోసారి తుంచి నాశనం చేయండి.', 'ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'ఒకే మందును వరుసగా రెండు సార్లు కొట్టకండి.'],
      hi: ['मुरझाई टहनियाँ और छेद वाले फल हर हफ्ते तोड़कर नष्ट करें।', 'एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'एक ही दवा लगातार दो बार न छिड़कें।'],
      en: ['Every week, cut off wilted shoot tips and bored fruits and destroy them.', 'Put 4 pheromone traps per acre.', 'Do not spray the same chemical twice in a row.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.4 ml', perAcre: '80 ml', wait: 3 },
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: 3 },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'brinjal_little_leaf',
    crop: 'brinjal',
    severe: true,
    name: { te: 'చిన్న ఆకు తెగులు', hi: 'छोटी पत्ती रोग', en: 'Little leaf' },
    match: { stunted: 5, green_insects: 2, yellowing: 1 },
    kw: ['little leaf', 'చిన్న ఆకు తెగులు', 'छोटी पत्ती'],
    signs: {
      te: 'ఆకులు చాలా చిన్నవిగా వచ్చి మొక్క గుబురుగా అవుతుంది; పూలు, కాయలు రావు. పచ్చ దోమ ఈ తెగులును వ్యాపింపజేస్తుంది.',
      hi: 'पत्ते बहुत छोटे होकर पौधा झाड़ीनुमा हो जाता है; फूल और फल नहीं आते। हरा तेला यह रोग फैलाता है।',
      en: 'Leaves become very small and the plant turns bushy, with no flowers or fruit. Leafhoppers spread this disease.',
    },
    steps: {
      te: ['ఈ తెగులుకు మందు లేదు. తెగులు సోకిన మొక్కలను వేర్లతో పీకి నాశనం చేయండి.', 'పచ్చ దోమను అదుపు చేస్తే తెగులు వ్యాప్తి తగ్గుతుంది.'],
      hi: ['इस रोग की कोई दवा नहीं। रोगी पौधे जड़ से उखाड़कर नष्ट करें।', 'हरे तेले को रोकने से रोग का फैलाव घटता है।'],
      en: ['There is no cure. Pull out sick plants with their roots and destroy them.', 'Controlling leafhoppers slows the spread.'],
    },
    sprays: [{ name: 'Imidacloprid 17.8% SL', perLitre: '0.3 ml', perAcre: '60 ml', wait: null }],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },

  // ------------------------------ ONION ------------------------------
  {
    id: 'onion_thrips',
    crop: 'onion',
    name: { te: 'తామర పురుగులు (త్రిప్స్)', hi: 'थ्रिप्स (चुरड़ा कीट)', en: 'Onion thrips' },
    match: { silvery: 5, insects: 2, curl: 1, tip_yellow: 1, drying: 1 },
    kw: ['thrips', 'తామర', 'త్రిప్స్', 'थ्रिप्स', 'चुरड़ा'],
    signs: {
      te: 'ఆకులపై తెల్లని, వెండి రంగు చారలు; ఆకు కొనలు ఎండి మెలికలు తిరుగుతాయి. ఆకుల మధ్య చాలా చిన్న పురుగులు ఉంటాయి.',
      hi: 'पत्तों पर सफेद, चाँदी जैसी धारियाँ; पत्तों के सिरे सूखकर मुड़ जाते हैं। पत्तों के बीच बहुत छोटे कीड़े होते हैं।',
      en: 'Silvery-white streaks on the leaves; leaf tips dry and twist. Very tiny insects hide between the leaves.',
    },
    steps: {
      te: ['ఎకరానికి 10 నీలం రంగు జిగట అట్టలు పెట్టండి.', 'ఉల్లి ఆకులు నునుపుగా ఉంటాయి — మందులో జిగురు (స్టిక్కర్) కలపండి.'],
      hi: ['एक एकड़ में 10 नीले चिपचिपे ट्रैप लगाएँ।', 'प्याज़ के पत्ते चिकने होते हैं — दवा में चिपकने वाला पदार्थ (स्टिकर) मिलाएँ।'],
      en: ['Put 10 blue sticky traps per acre.', 'Onion leaves are waxy — add a sticker (spreader) to the spray.'],
    },
    sprays: [
      { name: 'Fipronil 5% SC', perLitre: '1 ml', perAcre: '200 ml', wait: 7 },
      { name: 'Profenofos 50% EC', perLitre: '1 ml', perAcre: '200 ml', wait: null },
    ],
    organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
  },
  {
    id: 'onion_purple_blotch',
    crop: 'onion',
    name: { te: 'ఊదా మచ్చ తెగులు', hi: 'बैंगनी धब्बा रोग', en: 'Purple blotch' },
    match: { purple: 5, spots: 2, ring_spots: 1, drying: 1 },
    kw: ['purple blotch', 'ఊదా మచ్చ', 'बैंगनी धब्बा'],
    signs: {
      te: 'ముందు ఆకులపై చిన్న తెల్లని మచ్చలు, తర్వాత మధ్యలో ఊదా రంగుతో పెద్ద మచ్చలు; ఆకులు పైనుండి ఎండిపోతాయి.',
      hi: 'पहले पत्तों पर छोटे सफेद धब्बे, फिर बीच में बैंगनी रंग के बड़े धब्बे; पत्ते ऊपर से सूखते हैं।',
      en: 'Small white spots first, then larger spots with a purple centre; the leaves dry from the top.',
    },
    steps: {
      te: ['పొలంలో నీరు నిలవకుండా చూడండి; తడి వాతావరణంలో తెగులు త్వరగా పెరుగుతుంది.', '10–15 రోజుల తేడాతో మందు మార్చి కొట్టండి.'],
      hi: ['खेत में पानी न रुकने दें; नम मौसम में रोग तेज़ी से बढ़ता है।', '10–15 दिन के अंतर पर दवा बदलकर छिड़कें।'],
      en: ['Do not let water stand in the field; the disease spreads fast in damp weather.', 'Spray every 10–15 days, changing the chemical each time.'],
    },
    sprays: [
      { name: 'Mancozeb 75% WP', perLitre: '2.5 g', perAcre: '500 g', wait: null },
      { name: 'Tebuconazole 25.9% EC', perLitre: '1 ml', perAcre: '200 ml', wait: null },
    ],
    organic: null,
  },

  // ------------------------------ BENGAL GRAM ------------------------------
  {
    id: 'bengalgram_pod_borer',
    crop: 'bengalgram',
    name: { te: 'శనగ పచ్చ పురుగు (కాయ తొలుచు పురుగు)', hi: 'चने की फली छेदक (इल्ली)', en: 'Gram pod borer' },
    match: { holes: 4, worm: 3, fruit: 2 },
    kw: ['pod borer', 'helicoverpa', 'పచ్చ పురుగు', 'కాయ తొలుచు', 'फली छेदक'],
    signs: {
      te: 'పురుగులు ముందు ఆకులను తింటాయి; తర్వాత కాయలకు గుండ్రని రంధ్రాలు చేసి, తల లోపల పెట్టి సగం శరీరం బయట ఉంచుతాయి.',
      hi: 'इल्लियाँ पहले पत्ते खाती हैं; फिर फलियों में गोल छेद करके सिर अंदर और आधा शरीर बाहर रखती हैं।',
      en: 'Caterpillars eat the leaves first, then bore round holes in the pods, with the head inside and half the body outside.',
    },
    steps: {
      te: ['ఎకరానికి 4 లింగాకర్షక బుట్టలు, 20 పక్షి స్థావరాలు పెట్టండి.', 'పురుగులు చిన్నగా ఉన్నప్పుడే మందు కొట్టండి — పెద్దవైతే అదుపు కష్టం.'],
      hi: ['एक एकड़ में 4 फेरोमोन ट्रैप और 20 पक्षी ठिकाने लगाएँ।', 'इल्लियाँ छोटी हों तभी छिड़काव करें — बड़ी होने पर रोकना मुश्किल है।'],
      en: ['Put 4 pheromone traps and 20 bird perches per acre.', 'Spray while the caterpillars are small — big ones are hard to control.'],
    },
    sprays: [
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null },
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'bengalgram_wilt',
    crop: 'bengalgram',
    severe: true,
    name: { te: 'ఎండు తెగులు (విల్ట్)', hi: 'उकठा रोग (विल्ट)', en: 'Fusarium wilt' },
    match: { wilting: 5, drying: 2, yellowing: 1 },
    kw: ['fusarium', 'విల్ట్', 'ఎండు తెగులు', 'उकठा', 'विल्ट'],
    signs: {
      te: 'మొక్కలు అక్కడక్కడ వాడి, తల వాల్చి ఎండిపోతాయి; వేరు చీల్చితే లోపల నల్లని-గోధుమ రంగు కనిపిస్తుంది.',
      hi: 'पौधे जगह-जगह मुरझाकर झुकते और सूखते हैं; जड़ चीरने पर अंदर काला-भूरा रंग दिखता है।',
      en: 'Plants droop, wilt and dry in patches. Split the root and the inside is dark brown.',
    },
    steps: {
      te: ['విల్ట్‌కు పిచికారీ మందు లేదు. వాడిన మొక్కలను పీకి నాశనం చేయండి.', 'వచ్చే సీజన్ తట్టుకునే రకం వాడండి, విత్తనాన్ని ట్రైకోడెర్మాతో (కిలో విత్తనానికి 4 గ్రా) శుద్ధి చేయండి.', 'జొన్న వంటి పంటలతో పంట మార్పిడి చేయండి.'],
      hi: ['उकठा की कोई छिड़काव दवा नहीं है। मुरझाए पौधे उखाड़कर नष्ट करें।', 'अगले मौसम रोग-रोधी किस्म लगाएँ और बीज को ट्राइकोडर्मा (4 ग्राम प्रति किलो बीज) से उपचारित करें।', 'ज्वार जैसी फसलों के साथ फसल चक्र अपनाएँ।'],
      en: ['No spray can cure wilt. Pull out wilted plants and destroy them.', 'Next season, use a wilt-resistant variety and treat the seed with Trichoderma (4 g per kg of seed).', 'Rotate with jowar or another non-pulse crop.'],
    },
    sprays: [],
    organic: null,
  },

  // ---------------------- BLACK GRAM & GREEN GRAM ----------------------
  ...['blackgram', 'greengram'].flatMap((crop) => [
    {
      id: `${crop}_yellow_mosaic`,
      crop,
      severe: true,
      name: { te: 'పల్లాకు తెగులు (ఎల్లో మొజాయిక్)', hi: 'पीला मोज़ेक रोग', en: 'Yellow mosaic virus' },
      match: { mosaic: 5, whitefly: 3, yellowing: 2, stunted: 1 },
      kw: ['yellow mosaic', 'పల్లాకు', 'ఎల్లో మొజాయిక్', 'पीला मोज़ेक'],
      signs: {
        te: 'ఆకులపై పసుపు, ఆకుపచ్చ మచ్చలు కలగలిసి కనిపిస్తాయి; తర్వాత ఆకు మొత్తం పసుపు అవుతుంది. తెల్ల దోమ ఈ వైరస్‌ను వ్యాపింపజేస్తుంది.',
        hi: 'पत्तों पर पीले और हरे चितकबरे धब्बे; बाद में पूरा पत्ता पीला हो जाता है। सफेद मक्खी यह वायरस फैलाती है।',
        en: 'Leaves show a patchy yellow-and-green mosaic, then turn fully yellow. Whitefly spreads this virus.',
      },
      steps: {
        te: ['వైరస్‌కు మందు లేదు. తెగులు సోకిన మొక్కలను తొలిదశలోనే పీకి నాశనం చేయండి.', 'ఎకరానికి 10 పసుపు రంగు జిగట అట్టలు పెట్టండి.', 'వచ్చే సీజన్ తట్టుకునే రకం వాడండి.'],
        hi: ['वायरस की कोई दवा नहीं। रोगी पौधे शुरू में ही उखाड़कर नष्ट करें।', 'एक एकड़ में 10 पीले चिपचिपे ट्रैप लगाएँ।', 'अगले मौसम रोग-रोधी किस्म लगाएँ।'],
        en: ['There is no cure for the virus. Pull out sick plants early and destroy them.', 'Put 10 yellow sticky traps per acre.', 'Next season, sow a resistant variety.'],
      },
      sprays: [{ name: 'Thiamethoxam 25% WG', perLitre: '0.2 g', perAcre: '40 g', wait: null }],
      organic: { name: 'Neem oil 1500 ppm', perLitre: '5 ml', perAcre: '1 litre' },
    },
    {
      id: `${crop}_powdery_mildew`,
      crop,
      name: { te: 'బూడిద తెగులు', hi: 'चूर्णिल आसिता (पाउडरी मिल्ड्यू)', en: 'Powdery mildew' },
      match: { white_growth: 5, spots: 1, yellowing: 1 },
      kw: ['powdery mildew', 'mildew', 'బూడిద తెగులు', 'पाउडरी', 'चूर्णिल'],
      signs: {
        te: 'ఆకులపై తెల్లని పిండి చల్లినట్లు బూజు; తర్వాత ఆకులు ఎండి రాలిపోతాయి.',
        hi: 'पत्तों पर सफेद पाउडर जैसी फफूंद; बाद में पत्ते सूखकर गिर जाते हैं।',
        en: 'White, powder-like growth on the leaves; later the leaves dry and drop.',
      },
      steps: {
        te: ['తెగులు కనిపించగానే మందు కొట్టండి; అవసరమైతే 10 రోజుల తర్వాత మళ్ళీ కొట్టండి.'],
        hi: ['रोग दिखते ही छिड़काव करें; ज़रूरत हो तो 10 दिन बाद फिर छिड़कें।'],
        en: ['Spray as soon as you see it; repeat after 10 days if needed.'],
      },
      sprays: [
        { name: 'Wettable Sulphur 80% WP', perLitre: '3 g', perAcre: '600 g', wait: null },
        { name: 'Carbendazim 50% WP', perLitre: '1 g', perAcre: '200 g', wait: null },
      ],
      organic: null,
    },
  ]),

  // ------------------------------ SESAME ------------------------------
  {
    id: 'sesame_phyllody',
    crop: 'sesame',
    severe: true,
    name: { te: 'వెర్రి తెగులు (ఫిల్లోడి)', hi: 'फिलोडी रोग', en: 'Phyllody' },
    match: { flowers_leafy: 5, stunted: 2, green_insects: 2 },
    kw: ['phyllody', 'ఫిల్లోడి', 'వెర్రి తెగులు', 'फिलोडी'],
    signs: {
      te: 'పూలు ఆకుపచ్చగా, ఆకుల్లా మారిపోతాయి; కాయలు రావు. మొక్క పైభాగం గుబురుగా అవుతుంది. పచ్చ దోమ ఈ తెగులును వ్యాపింపజేస్తుంది.',
      hi: 'फूल हरे होकर पत्तियों जैसे बन जाते हैं; फलियाँ नहीं बनतीं। ऊपरी भाग झाड़ीनुमा हो जाता है। हरा तेला यह रोग फैलाता है।',
      en: 'Flowers turn green and leaf-like, so no capsules form, and the top becomes bushy. Leafhoppers spread it.',
    },
    steps: {
      te: ['ఈ తెగులుకు మందు లేదు. తెగులు సోకిన మొక్కలను పీకి నాశనం చేయండి.', 'పచ్చ దోమను అదుపు చేస్తే వ్యాప్తి తగ్గుతుంది.'],
      hi: ['इस रोग की कोई दवा नहीं। रोगी पौधे उखाड़कर नष्ट करें।', 'हरे तेले को रोकने से फैलाव घटता है।'],
      en: ['There is no cure. Pull out sick plants and destroy them.', 'Controlling leafhoppers slows the spread.'],
    },
    sprays: [{ name: 'Imidacloprid 17.8% SL', perLitre: '0.3 ml', perAcre: '60 ml', wait: null }],
    organic: null,
  },
  {
    id: 'sesame_leaf_webber',
    crop: 'sesame',
    name: { te: 'ఆకుచుట్టు, కాయ తొలుచు పురుగు', hi: 'पत्ती लपेटक एवं फली छेदक', en: 'Leaf webber and capsule borer' },
    match: { webbing: 5, holes: 2, worm: 2 },
    kw: ['leaf webber', 'webber', 'capsule borer', 'ఆకుచుట్టు', 'पत्ती लपेटक'],
    signs: {
      te: 'పురుగులు లేత ఆకులు, పూలను గూడులా అల్లి లోపల తింటాయి; కాయలకు రంధ్రాలు చేస్తాయి.',
      hi: 'इल्लियाँ कोमल पत्तों और फूलों को जाले से जोड़कर अंदर खाती हैं; फलियों में छेद करती हैं।',
      en: 'Caterpillars web together tender leaves and flowers and feed inside; they also bore into the capsules.',
    },
    steps: {
      te: ['గూడు కట్టిన కొమ్మ చివర్లను తుంచి నాశనం చేయండి.', 'పురుగులు చిన్నగా ఉన్నప్పుడే మందు కొట్టండి.'],
      hi: ['जाले वाली टहनियों के सिरे तोड़कर नष्ट करें।', 'इल्लियाँ छोटी हों तभी छिड़काव करें।'],
      en: ['Pick off webbed shoot tips and destroy them.', 'Spray while the caterpillars are small.'],
    },
    sprays: [
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
      { name: 'Quinalphos 25% EC', perLitre: '2 ml', perAcre: '400 ml', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },

  // ------------------------------ SUNFLOWER ------------------------------
  {
    id: 'sunflower_head_borer',
    crop: 'sunflower',
    name: { te: 'పువ్వు తొలుచు పచ్చ పురుగు', hi: 'मुंडक छेदक (इल्ली)', en: 'Head borer' },
    match: { worm: 4, holes: 3, fruit: 1 },
    kw: ['head borer', 'helicoverpa', 'పువ్వు తొలుచు', 'मुंडक छेदक'],
    signs: {
      te: 'పచ్చ పురుగులు పువ్వు (తల) లోపలికి తొలిచి గింజలను తింటాయి; పువ్వుపై రంధ్రాలు, విసర్జన కనిపిస్తాయి.',
      hi: 'हरी इल्लियाँ फूल (मुंडक) में घुसकर दाने खाती हैं; फूल पर छेद और बीट दिखती है।',
      en: 'Green caterpillars bore into the flower head and eat the seeds, leaving holes and droppings.',
    },
    steps: {
      te: ['ఎకరానికి 4 లింగాకర్షక బుట్టలు, 20 పక్షి స్థావరాలు పెట్టండి.', 'పువ్వు విచ్చుకునే దశలో పువ్వులను గమనించండి.'],
      hi: ['एक एकड़ में 4 फेरोमोन ट्रैप और 20 पक्षी ठिकाने लगाएँ।', 'फूल खिलने के समय फूलों को ध्यान से देखें।'],
      en: ['Put 4 pheromone traps and 20 bird perches per acre.', 'Check the flower heads closely when they open.'],
    },
    sprays: [
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'sunflower_leaf_spot',
    crop: 'sunflower',
    name: { te: 'ఆకు మచ్చ తెగులు (ఆల్టర్నేరియా)', hi: 'पत्ती धब्बा (ऑल्टरनेरिया)', en: 'Alternaria leaf spot' },
    match: { spots: 4, ring_spots: 2, drying: 1, yellowing: 1 },
    kw: ['alternaria', 'leaf spot', 'ఆల్టర్నేరియా', 'ऑल्टरनेरिया'],
    signs: {
      te: 'ఆకులపై గోధుమ-నల్లని గుండ్రని మచ్చలు, చుట్టూ పసుపు వలయం; ఆకులు ఎండి రాలిపోతాయి.',
      hi: 'पत्तों पर भूरे-काले गोल धब्बे, चारों ओर पीला घेरा; पत्ते सूखकर गिरते हैं।',
      en: 'Round dark brown spots with a yellow ring on the leaves; the leaves dry and fall.',
    },
    steps: {
      te: ['కింది ఆకులకు తెగులు కనిపించగానే మందు కొట్టండి; 15 రోజుల తర్వాత మళ్ళీ కొట్టండి.'],
      hi: ['नीचे के पत्तों पर रोग दिखते ही छिड़काव करें; 15 दिन बाद फिर करें।'],
      en: ['Spray as soon as the lower leaves show spots; repeat after 15 days.'],
    },
    sprays: [{ name: 'Mancozeb 75% WP', perLitre: '2.5 g', perAcre: '500 g', wait: null }],
    organic: null,
  },

  // ------------------------------ JOWAR ------------------------------
  {
    id: 'jowar_stem_borer',
    crop: 'jowar',
    name: { te: 'కాండం తొలుచు పురుగు', hi: 'तना छेदक', en: 'Stem borer' },
    match: { dead_heart: 5, holes: 2, worm: 1 },
    kw: ['stem borer', 'కాండం తొలుచు', 'కాండం తొలిచే', 'तना छेदक'],
    signs: {
      te: 'మొవ్వు ఎండిపోతుంది (డెడ్ హార్ట్); ఆకులపై వరుసగా చిన్న రంధ్రాలు; కాండం లోపల పురుగు ఉంటుంది.',
      hi: 'बीच की पत्ती सूख जाती है (डेड हार्ट); पत्तों पर कतार में छोटे छेद; तने के अंदर सुंडी होती है।',
      en: 'The central shoot dries (dead heart), rows of small holes appear on the leaves, and the caterpillar is inside the stem.',
    },
    steps: {
      te: ['ఎండిన మొవ్వులున్న మొక్కలను తీసి నాశనం చేయండి.', 'కోత తర్వాత మొదళ్లను దున్ని నాశనం చేయండి.'],
      hi: ['सूखी गोभ वाले पौधे निकालकर नष्ट करें।', 'कटाई के बाद ठूँठ जोतकर नष्ट करें।'],
      en: ['Pull out plants with dead hearts and destroy them.', 'After harvest, plough in and destroy the stubble.'],
    },
    sprays: [{ name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.3 ml', perAcre: '60 ml', wait: null }],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },
  {
    id: 'jowar_fall_armyworm',
    crop: 'jowar',
    name: { te: 'కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్)', hi: 'फॉल आर्मीवर्म (सैनिक कीट)', en: 'Fall armyworm' },
    match: { frass: 4, whorl: 4, holes: 3, worm: 3 },
    kw: ['armyworm', 'fall armyworm', 'కత్తెర పురుగు', 'ఆర్మీవార్మ్', 'फॉल आर्मीवर्म', 'सैनिक कीट'],
    signs: {
      te: 'ఆకులలో, మధ్య సుడిలో చిరిగినట్లు రంధ్రాలు, రంపపు పొట్టు లాంటి విసర్జన. పురుగు తలపై తలకిందుల Y గుర్తు ఉంటుంది.',
      hi: 'पत्तियों और गोभ में फटे हुए छेद, बुरादे जैसी बीट। सुंडी के सिर पर उल्टा Y निशान होता है।',
      en: 'Ragged holes in the leaves and the central whorl, with sawdust-like droppings. The caterpillar has an upside-down Y mark on its head.',
    },
    steps: {
      te: ['ఉదయాన్నే సుడులను గమనించండి; కొత్త నష్టం కనిపిస్తే వెంటనే చర్య తీసుకోండి.', 'ఎకరానికి 4 లింగాకర్షక బుట్టలు పెట్టండి.', 'మందు ఆకుల పైన కాకుండా సుడిలో పడేలా కొట్టండి.'],
      hi: ['सुबह-सुबह गोभ देखें; नया नुकसान दिखे तो तुरंत उपाय करें।', 'एक एकड़ में 4 फेरोमोन ट्रैप लगाएँ।', 'दवा पत्तों के ऊपर नहीं, गोभ के अंदर डालें।'],
      en: ['Check the whorls early in the morning; act as soon as you see fresh damage.', 'Put 4 pheromone traps per acre.', 'Spray into the whorl, not just on top of the leaves.'],
    },
    sprays: [
      { name: 'Emamectin benzoate 5% SG', perLitre: '0.4 g', perAcre: '80 g', wait: null },
      { name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.4 ml', perAcre: '80 ml', wait: null },
    ],
    organic: { name: 'NSKE 5% (neem seed kernel extract)', perLitre: '50 ml', perAcre: '10 litres' },
  },

  // ------------------------------ SUGARCANE ------------------------------
  {
    id: 'sugarcane_early_shoot_borer',
    crop: 'sugarcane',
    name: { te: 'పీక పురుగు (మొవ్వు తొలుచు పురుగు)', hi: 'अगेती तना छेदक', en: 'Early shoot borer' },
    match: { dead_heart: 5, holes: 2, worm: 1 },
    kw: ['early shoot borer', 'shoot borer', 'పీక పురుగు', 'अगेती तना छेदक'],
    signs: {
      te: 'లేత తోటలో మొవ్వు ఎండిపోతుంది; లాగితే సులభంగా ఊడి వచ్చి కుళ్ళిన వాసన వస్తుంది. మొదలు దగ్గర రంధ్రాలు ఉంటాయి.',
      hi: 'छोटी फसल में बीच की पत्ती सूख जाती है; खींचने पर आसानी से निकलती है और सड़ी गंध आती है। नीचे छेद होते हैं।',
      en: 'In young cane the central shoot dries; it pulls out easily and smells rotten. There are bore holes near the base.',
    },
    steps: {
      te: ['ఎండిన మొవ్వులున్న పిలకలను నేల మట్టానికి కోసి నాశనం చేయండి.', 'నాటిన 45 రోజుల తర్వాత మొదళ్లకు మట్టి ఎగదోయండి.'],
      hi: ['सूखी गोभ वाले कल्ले ज़मीन से काटकर नष्ट करें।', 'रोपाई के 45 दिन बाद जड़ों पर मिट्टी चढ़ाएँ।'],
      en: ['Cut affected shoots at ground level and destroy them.', 'Earth up the rows about 45 days after planting.'],
    },
    sprays: [{ name: 'Chlorantraniliprole 18.5% SC', perLitre: '0.75 ml', perAcre: '150 ml', wait: null }],
    organic: null,
  },
  {
    id: 'sugarcane_red_rot',
    crop: 'sugarcane',
    severe: true,
    name: { te: 'ఎర్ర కుళ్ళు తెగులు', hi: 'लाल सड़न रोग', en: 'Red rot' },
    match: { red_inside: 5, rot: 2, drying: 2, yellowing: 1, wilting: 1 },
    kw: ['red rot', 'ఎర్ర కుళ్ళు', 'ఎర్ర కుళ్లు', 'लाल सड़न'],
    signs: {
      te: 'పై ఆకులు పసుపు రంగుకు మారి ఎండిపోతాయి; గడ చీల్చితే లోపల ఎరుపు రంగు, మధ్యలో తెల్లని అడ్డ పట్టీలు, పుల్లని వాసన ఉంటాయి.',
      hi: 'ऊपर के पत्ते पीले होकर सूखते हैं; गन्ना चीरने पर अंदर लाल रंग, बीच में सफेद आड़ी पट्टियाँ और खट्टी गंध होती है।',
      en: 'The top leaves turn yellow and dry. Split the cane and the inside is red with white cross-bands and a sour smell.',
    },
    steps: {
      te: ['ఈ తెగులుకు మందు లేదు. తెగులు సోకిన గుబ్బలను వేర్లతో తీసి కాల్చివేయండి.', 'తెగులు పొలం నీరు ఇతర పొలాలకు పోకుండా చూడండి.', 'ఆరోగ్యకరమైన విత్తన ముచ్చెలు, తట్టుకునే రకాలు వాడండి; పంట మార్పిడి చేయండి.'],
      hi: ['इसकी कोई दवा नहीं। रोगी झुंड जड़ सहित निकालकर जला दें।', 'रोगी खेत का पानी दूसरे खेतों में न जाने दें।', 'स्वस्थ बीज-टुकड़े और रोग-रोधी किस्म लगाएँ; फसल चक्र अपनाएँ।'],
      en: ['No spray cures it. Dig out affected clumps and burn them.', 'Do not let water from the sick field flow into other fields.', 'Plant healthy setts of a resistant variety and rotate crops.'],
    },
    sprays: [],
    organic: null,
  },
];

// Symptom chips the app offers per crop when it needs to ask a follow-up.
// Each chip on its own (with the crop) is enough to reach an answer.
export const CROP_SYMPTOM_CHIPS = {
  chilli: ['curl_up', 'curl_down', 'stunted', 'rot', 'dieback'],
  cotton: ['pink', 'whitefly', 'red_edges', 'sticky', 'rosette'],
  paddy: ['round_patches', 'eye_spots', 'dead_heart', 'white_ear', 'tip_yellow'],
  tomato: ['holes', 'ring_spots', 'wet_patches', 'white_growth', 'stunted'],
  maize: ['frass', 'whorl', 'long_spots'],
  groundnut: ['spots', 'holes'],
  redgram: ['holes', 'webbing', 'wilting'],
  brinjal: ['holes', 'dieback', 'stunted'],
  onion: ['silvery', 'purple'],
  bengalgram: ['holes', 'wilting'],
  blackgram: ['mosaic', 'white_growth'],
  greengram: ['mosaic', 'white_growth'],
  sesame: ['flowers_leafy', 'webbing'],
  sunflower: ['worm', 'spots'],
  jowar: ['dead_heart', 'whorl'],
  sugarcane: ['dead_heart', 'red_inside'],
};

export const PROBLEM_BY_ID = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]));
