// Run with: npm test
// Makes sure every piece of on-screen / spoken text exists in Telugu, Hindi
// and English, and that each language really uses its own script.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { t, buildSpeechParts, shareText } from './i18n.js';
import { TAGS, CROPS, PROBLEMS } from '../../server/knowledge.js';
import { diagnoseOffline } from '../../server/diagnose.js';

const LANGS = ['te', 'hi', 'en'];
const TELUGU = /[ఀ-౿]/;
const DEVANAGARI = /[ऀ-ॿ]/;
const script = { te: TELUGU, hi: DEVANAGARI };

test('every UI text key exists in all three languages, with the same type', () => {
  const en = t('en');
  for (const lang of ['te', 'hi']) {
    const tt = t(lang);
    assert.deepEqual(Object.keys(tt).sort(), Object.keys(en).sort(), `${lang} has different keys from en`);
    for (const key of Object.keys(en)) {
      assert.equal(typeof tt[key], typeof en[key], `${lang}.${key} type`);
      if (typeof en[key] === 'function') assert.equal(tt[key].length, en[key].length, `${lang}.${key} arguments`);
      if (Array.isArray(en[key])) assert.equal(tt[key].length, en[key].length, `${lang}.${key} length`);
    }
  }
});

test('Telugu and Hindi text is really written in Telugu / Hindi script', () => {
  // Brand names, numbers and these short technical words may stay in English.
  const allowedLatin = new Set(['appName', 'tryExamples']);
  for (const lang of ['te', 'hi']) {
    const tt = t(lang);
    for (const [key, value] of Object.entries(tt)) {
      if (allowedLatin.has(key) || typeof value !== 'string') continue;
      assert.ok(script[lang].test(value), `${lang}.${key} is not in ${lang} script: "${value}"`);
    }
  }
});

test('crop names and symptom labels exist in all three languages and scripts', () => {
  for (const [id, crop] of Object.entries(CROPS)) {
    for (const lang of LANGS) assert.ok(crop.name[lang], `crop ${id}.${lang}`);
    assert.ok(TELUGU.test(crop.name.te) && DEVANAGARI.test(crop.name.hi), `crop ${id} script`);
  }
  for (const [id, tag] of Object.entries(TAGS)) {
    for (const lang of LANGS) assert.ok(tag.label[lang], `tag ${id}.${lang}`);
    assert.ok(TELUGU.test(tag.label.te), `tag ${id}.te script`);
    assert.ok(DEVANAGARI.test(tag.label.hi), `tag ${id}.hi script`);
  }
});

test('every answer – screen, speech and WhatsApp text – comes back in the chosen language', () => {
  for (const p of PROBLEMS) {
    for (const lang of LANGS) {
      const tt = t(lang);
      // Ask in English words but with the UI language set to `lang`.
      const r = diagnoseOffline({ text: p.kw[0], lang, cropHint: p.crop, extraTags: Object.keys(p.match).filter((k) => p.match[k] > 0) });
      assert.equal(r.status, 'answer', `${p.id} ${lang}`);
      assert.equal(r.problem.name, p.name[lang], `${p.id} name in ${lang}`);
      assert.equal(r.problem.signs, p.signs[lang], `${p.id} signs in ${lang}`);
      assert.deepEqual(r.problem.steps, p.steps[lang], `${p.id} steps in ${lang}`);
      assert.equal(r.crop.name, CROPS[p.crop].name[lang], `${p.id} crop in ${lang}`);
      for (const h of r.heard) assert.equal(h.label, TAGS[h.tag].label[lang], `${p.id} heard label in ${lang}`);

      const spoken = buildSpeechParts(r.problem, tt).map((x) => x.text).join(' ');
      const shared = shareText(r, tt);
      if (lang !== 'en') {
        assert.ok(script[lang].test(spoken), `${p.id} speech not in ${lang}`);
        assert.ok(script[lang].test(shared), `${p.id} share text not in ${lang}`);
      } else {
        assert.ok(!TELUGU.test(spoken) && !DEVANAGARI.test(spoken), `${p.id} English speech has Indic text`);
        assert.ok(!TELUGU.test(shared) && !DEVANAGARI.test(shared), `${p.id} English share text has Indic text`);
      }
    }
  }
});
