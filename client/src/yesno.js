// Understands a spoken "yes" or "no" in Telugu, Hindi or English.
// "No" words are checked first so "not correct" / "सही नहीं" count as no.

const NO_SCRIPT = ['కాదు', 'లేదు', 'వద్దు', 'తప్పు', 'नहीं', 'नही', 'गलत', 'ग़लत'];
const YES_SCRIPT = ['అవును', 'ఔను', 'అవునండి', 'సరే', 'సరైన', 'కరెక్ట్', 'हाँ', 'हां', 'सही', 'ठीक', 'बिल्कुल'];
const NO_LATIN = ['no', 'nope', 'not', 'wrong', 'incorrect', 'kaadu', 'kadu', 'ledu', 'vaddu', 'nahi', 'nahin', 'galat'];
const YES_LATIN = ['yes', 'yeah', 'yep', 'yup', 'correct', 'right', 'ok', 'okay', 'sure', 'haan', 'han', 'ha', 'avunu', 'avnu', 'sare', 'sahi', 'theek', 'ji'];

const hasWord = (text, words) => words.some((w) => new RegExp(`(^|[^a-z])${w}($|[^a-z])`).test(text));
const hasPart = (text, parts) => parts.some((p) => text.includes(p));

/** @returns {'yes' | 'no' | null} */
export function yesOrNo(spoken) {
  const text = ` ${String(spoken || '').toLowerCase().normalize('NFC')} `;
  if (hasPart(text, NO_SCRIPT) || hasWord(text, NO_LATIN)) return 'no';
  if (hasPart(text, YES_SCRIPT) || hasWord(text, YES_LATIN)) return 'yes';
  return null;
}
