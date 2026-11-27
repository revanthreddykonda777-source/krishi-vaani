// Offline diagnosis: turns what the farmer said into a crop, a set of
// symptoms, and the best-matching problem from the knowledge base.
// Works with Telugu, Hindi, English, and mixed sentences such as
// "chilli leaves ki yellow color vachindi".

import { CROPS, TAGS, PROBLEMS, PROBLEM_BY_ID, CROP_SYMPTOM_CHIPS, SPRAY_LITRES_PER_ACRE } from './knowledge.js';
import { detectAdvice, buildAdvice } from './advisor.js';

export const LANGS = ['te', 'hi', 'en'];
const MIN_SCORE_TO_ANSWER = 4;

const LATIN = /^[\x00-\x7f]+$/;

// Speech engines sometimes return nukta / ZWJ variants – fold them away.
export function normalize(text) {
  return String(text || '')
    .normalize('NFC')
    .replace(/[​-‍﻿]/g, '')
    .replace(/़/g, '') // Devanagari nukta (फ़ -> फ)
    .toLowerCase()
    .replace(/[“”"'`’‘.,!?;:()\[\]{}|।॥]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const matcherCache = new Map();
function matcherFor(keyword) {
  let m = matcherCache.get(keyword);
  if (!m) {
    // A trailing * marks a romanised word stem: "mudi*" matches "mudichukuni".
    const isStem = keyword.endsWith('*');
    const kw = normalize(isStem ? keyword.slice(0, -1) : keyword);
    if (LATIN.test(kw)) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      const re = new RegExp(`(^|[^a-z])${escaped}${isStem ? '' : '(?=$|[^a-z])'}`);
      m = (text) => re.test(text);
    } else {
      m = (text) => text.includes(kw);
    }
    matcherCache.set(keyword, m);
  }
  return m;
}

const hasAny = (text, keywords) => keywords.some((kw) => matcherFor(kw)(text));

// Words that contain a crop name but mean something else
// ("बैंगनी" = purple, not brinjal).
const NOT_CROP_WORDS = ['बैंगनी'].map(normalize);

export function detectCrop(rawText) {
  const text = NOT_CROP_WORDS.reduce((t, w) => t.split(w).join(' '), rawText);
  // Every crop keyword heard. A short name heard only inside a longer name of
  // another crop does not count: "శనగ" inside "వేరుశనగ" is groundnut, not
  // Bengal gram; "జొన్న" inside "మొక్కజొన్న" is maize; "मूंग" inside "मूंगफली".
  const heard = [];
  for (const [id, crop] of Object.entries(CROPS)) {
    for (const kw of crop.kw) if (matcherFor(kw)(text)) heard.push({ id, kw: normalize(kw.replace(/\*$/, '')) });
  }
  const counts = (h) => !heard.some((o) => o.id !== h.id && o.kw.length > h.kw.length && o.kw.includes(h.kw));
  let best = null;
  let bestHits = 0;
  for (const id of Object.keys(CROPS)) {
    const hits = heard.filter((h) => h.id === id && counts(h)).length;
    if (hits > bestHits) {
      best = id;
      bestHits = hits;
    }
  }
  return best;
}

export function detectTags(text) {
  return Object.keys(TAGS).filter((tag) => hasAny(text, TAGS[tag].kw));
}

export function scoreProblems(cropId, tags, text) {
  const tagSet = new Set(tags);
  return PROBLEMS.filter((p) => p.crop === cropId)
    .map((p) => {
      let score = 0;
      for (const [tag, weight] of Object.entries(p.match)) {
        if (tagSet.has(tag)) score += weight;
      }
      const named = hasAny(text, p.kw);
      if (named) score += 6;
      return { problem: p, score, named };
    })
    .sort((a, b) => b.score - a.score);
}

// ---------------------------------------------------------------------------
// Localisation helpers – the client gets ready-to-show text in one language.
// ---------------------------------------------------------------------------
const pick = (obj, lang) => (obj ? obj[lang] ?? obj.en : null);

export function localizeProblem(p, lang) {
  return {
    id: p.id,
    name: pick(p.name, lang),
    nameEn: p.name.en,
    signs: pick(p.signs, lang),
    steps: pick(p.steps, lang),
    sprays: p.sprays.map((s) => ({ ...s })),
    organic: p.organic ? { ...p.organic } : null,
    severe: Boolean(p.severe),
    litresPerAcre: SPRAY_LITRES_PER_ACRE,
  };
}

const cropInfo = (id, lang) => (id ? { id, name: pick(CROPS[id].name, lang) } : null);
const tagInfo = (tag, lang) => ({ tag, label: pick(TAGS[tag].label, lang) });

// Builds the API response from a decision. Shared by the offline matcher and
// the AI path, so both always answer from the same vetted knowledge base.
export function buildResponse({ lang, cropId, tags, ranked, attempt = 1, source = 'offline', note = null }) {
  const base = {
    source,
    note,
    crop: cropInfo(cropId, lang),
    heard: tags.filter((t) => TAGS[t]).map((t) => tagInfo(t, lang)),
  };

  if (!cropId) {
    return {
      ...base,
      status: 'need_crop',
      cropChoices: Object.keys(CROPS).map((id) => cropInfo(id, lang)),
    };
  }

  const best = ranked[0];
  if (!best || best.score < MIN_SCORE_TO_ANSWER) {
    // After two unclear tries, stop asking and send the farmer to a person.
    if (attempt >= 3) {
      return { ...base, status: 'unsure' };
    }
    return {
      ...base,
      status: 'need_symptom',
      symptomChoices: CROP_SYMPTOM_CHIPS[cropId].map((t) => tagInfo(t, lang)),
    };
  }

  const second = ranked[1];
  const clearWinner = !second || best.score - second.score >= 3;
  const confidence = (best.named || best.score >= 7) && clearWinner ? 'high' : 'medium';
  const alternatives =
    second && second.score >= MIN_SCORE_TO_ANSWER && !clearWinner
      ? [{ id: second.problem.id, name: pick(second.problem.name, lang) }]
      : [];

  // Only list the symptoms that actually point to the chosen problem.
  const relevant = tags.filter((t) => (best.problem.match[t] ?? 0) > 0);

  return {
    ...base,
    heard: relevant.map((t) => tagInfo(t, lang)),
    status: 'answer',
    confidence,
    problem: localizeProblem(best.problem, lang),
    alternatives,
  };
}

export function diagnoseOffline({ text, lang = 'te', cropHint = null, attempt = 1, extraTags = [], now }) {
  const clean = normalize(text);
  const spokenCrop = detectCrop(clean);
  const cropId = spokenCrop ?? (CROPS[cropHint] ? cropHint : null);
  const tags = [...new Set([...detectTags(clean), ...extraTags])];
  const ranked = cropId ? scoreProblems(cropId, tags, clean) : [];

  // "Which crop should I grow in July / in black soil?" → crop advice,
  // unless the farmer clearly described a crop problem.
  const advice = extraTags.length === 0 ? detectAdvice(clean, { now }) : null;
  const clearProblem = cropId && ranked[0] && ranked[0].score >= MIN_SCORE_TO_ANSWER;
  if (advice && !clearProblem) return { ...buildAdvice(advice, lang), source: 'offline' };

  // Nothing about crops, signs or crop choice → say what the app can help with.
  if (!cropId && tags.length === 0) return { status: 'help', source: 'offline', crop: null, heard: [] };

  return buildResponse({ lang, cropId, tags, ranked, attempt });
}

// Used by the AI path: rank one chosen problem first, keep the rest offline-scored.
export function rankWithChoice(cropId, tags, text, problemId) {
  const ranked = scoreProblems(cropId, tags, normalize(text));
  const chosen = PROBLEM_BY_ID[problemId];
  if (!chosen || chosen.crop !== cropId) return ranked;
  const rest = ranked.filter((r) => r.problem.id !== problemId);
  const top = ranked.find((r) => r.problem.id === problemId);
  // The AI confirmed this problem: treat it as named by the farmer.
  return [{ problem: chosen, score: Math.max(top?.score ?? 0, 7), named: true }, ...rest];
}
