// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { diagnoseOffline } from './diagnose.js';
import { SEASONS, SOILS, adviceQuestion } from './advisor.js';

const TELUGU = /[ఀ-౿]/;
const DEVANAGARI = /[ऀ-ॿ]/;
const ask = (text, lang = 'en', now) => diagnoseOffline({ text, lang, now });

test('Telugu: which crop in July → kharif crops, in Telugu', () => {
  const r = ask('జూలైలో ఏ పంట వేయాలి?', 'te');
  assert.equal(r.status, 'advice');
  assert.equal(r.season, 'kharif');
  assert.equal(r.month, 7);
  assert.ok(r.items.some((i) => i.id === 'paddy'));
  assert.ok(TELUGU.test(r.title) && TELUGU.test(r.items[0].name) && TELUGU.test(r.tips[0]));
});

test('Telugu: "మే" only counts as the month when it is the whole word', () => {
  const r = ask('మేలో ఏ పంట వేయాలి', 'te');
  assert.equal(r.status, 'advice');
  assert.equal(r.month, 5);
  assert.equal(r.season, 'summer');
});

test('Hindi: which crop for black soil → black-soil crops, in Hindi', () => {
  const r = ask('काली मिट्टी में कौन सी फसल लगाएँ?', 'hi');
  assert.equal(r.status, 'advice');
  assert.equal(r.soil, 'black');
  assert.ok(r.items.some((i) => i.id === 'cotton'));
  assert.ok(DEVANAGARI.test(r.title) && DEVANAGARI.test(r.items[0].name));
});

test('English: which crop in rabi → rabi crops', () => {
  const r = ask('Which crop should I grow in rabi?');
  assert.equal(r.status, 'advice');
  assert.equal(r.season, 'rabi');
});

test('No month given → uses the current month', () => {
  const r = ask('Which crop should I grow?', 'en', new Date(2026, 10, 27)); // November
  assert.equal(r.status, 'advice');
  assert.equal(r.month, 11);
  assert.equal(r.season, 'rabi');
});

test('Soil + season together → only crops that fit both', () => {
  const r = ask('నల్ల రేగడి నేలలో ఖరీఫ్‌లో ఏ పంట వేయాలి?', 'te');
  assert.equal(r.kind, 'both');
  for (const item of r.items) assert.ok(SOILS.black.crops.includes(item.id), item.id);
});

test('Pest questions are not mistaken for crop-choice questions', () => {
  assert.equal(ask('ఏ మందు వేయాలి? మిరప ఆకులు పైకి ముడుచుకుంటున్నాయి, కింద చిన్న పురుగులు', 'te').problem?.id, 'chilli_thrips');
  assert.equal(ask('which medicine for cotton whitefly, leaves are sticky').problem?.id, 'cotton_whitefly');
  assert.equal(ask('कपास के पत्ते लाल हो रहे हैं, हरे कीड़े हैं', 'hi').problem?.id, 'cotton_jassid');
});

test('Unrelated question → honest "here is what I can help with"', () => {
  assert.equal(ask('hello how are you').status, 'help');
  assert.equal(ask('నమస్కారం', 'te').status, 'help');
});

test('"In which month, which crop?" → whole-year crop calendar, in the question language', () => {
  for (const [text, lang, script] of [
    ['ఏ నెలలో ఏ పంటలు సాగు చేయాలి?', 'te', TELUGU],
    ['किस महीने में कौन सी फसल उगानी चाहिए?', 'hi', DEVANAGARI],
    ['In which month, which crops do we need to cultivate?', 'en', null],
  ]) {
    const r = ask(text, lang);
    assert.equal(r.status, 'advice', `${lang}: ${r.status}`);
    assert.equal(r.kind, 'calendar', lang);
    assert.deepEqual(r.items.map((i) => i.id), ['kharif', 'rabi', 'summer'], lang);
    if (script) assert.ok(script.test(r.title) && script.test(r.items[0].note), `${lang} script`);
  }
  // A named month still gets that month's answer, not the calendar.
  assert.equal(ask('ఏ నెలలో కాదు, జూలైలో ఏ పంట వేయాలి?', 'te').month, 7);
});

test('Every quick advice button question is understood in every language', () => {
  for (const lang of ['te', 'hi', 'en']) {
    for (const season of Object.keys(SEASONS)) {
      const r = ask(adviceQuestion({ season }, lang), lang);
      assert.equal(r.status, 'advice', `${season} ${lang}`);
      assert.equal(r.season, season, `${season} ${lang}`);
    }
    for (const soil of Object.keys(SOILS)) {
      const r = ask(adviceQuestion({ soil }, lang), lang);
      assert.equal(r.status, 'advice', `${soil} ${lang}`);
      assert.equal(r.soil, soil, `${soil} ${lang}`);
    }
    assert.equal(ask(adviceQuestion({}, lang), lang).status, 'advice', `this month ${lang}`);
  }
});
