// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { diagnoseOffline } from './diagnose.js';
import { PROBLEMS, TAGS, CROPS, CROP_SYMPTOM_CHIPS } from './knowledge.js';

const answer = (text, extra = {}) => diagnoseOffline({ text, lang: 'en', ...extra });

test('Telugu: chilli leaves curling upward with small insects -> thrips', () => {
  const r = diagnoseOffline({ text: 'మిరప ఆకులు పైకి ముడుచుకుంటున్నాయి, కింద చిన్న పురుగులు ఉన్నాయి', lang: 'te' });
  assert.equal(r.status, 'answer');
  assert.equal(r.problem.id, 'chilli_thrips');
  assert.equal(r.crop.id, 'chilli');
});

test('Telugu: chilli leaves curling downward, thick -> mites', () => {
  const r = diagnoseOffline({ text: 'మిర్చి ఆకులు కిందికి ముడుచుకుని మందంగా ఉన్నాయి', lang: 'te' });
  assert.equal(r.problem?.id, 'chilli_mites');
});

test('Hindi: cotton sticky leaves with white flies -> whitefly', () => {
  const r = diagnoseOffline({ text: 'कपास के पत्ते चिपचिपे हैं और सफेद मक्खी उड़ रही है', lang: 'hi' });
  assert.equal(r.problem?.id, 'cotton_whitefly');
});

test('Mixed Telugu-English: paddy brown hoppers drying in circles -> BPH', () => {
  const r = diagnoseOffline({ text: 'vari polam lo circles ga endipothundi, base lo brown hopper unnayi', lang: 'te' });
  assert.equal(r.problem?.id, 'paddy_bph');
});

test('Romanised Telugu typing: mirchi akulu kindiki mudichukuni mandanga -> mites', () => {
  const r = diagnoseOffline({ text: 'mirchi akulu kindiki mudichukuni mandanga unnayi', lang: 'te' });
  assert.equal(r.problem?.id, 'chilli_mites');
});

test('English: tomato fruits with holes and caterpillar -> fruit borer', () => {
  assert.equal(answer('My tomato fruits have holes and a green caterpillar inside').problem?.id, 'tomato_fruit_borer');
});

test('English: paddy eye shaped spots -> blast', () => {
  assert.equal(answer('paddy leaves have eye shaped spots with grey centre').problem?.id, 'paddy_blast');
});

test('No crop mentioned -> asks which crop', () => {
  const r = answer('leaves are curling and there are insects');
  assert.equal(r.status, 'need_crop');
  assert.equal(r.cropChoices.length, Object.keys(CROPS).length);
});

test('Crop chosen on screen is used when not spoken', () => {
  const r = answer('leaves curling upward with tiny insects', { cropHint: 'chilli' });
  assert.equal(r.problem?.id, 'chilli_thrips');
});

test('Vague description -> asks a follow-up, then gives up after repeated tries', () => {
  assert.equal(answer('my cotton is not good').status, 'need_symptom');
  assert.equal(answer('my cotton is not good', { attempt: 3 }).status, 'unsure');
});

test('Severe problems are flagged for an expert', () => {
  const r = answer('tomato has dark water soaked patches and white fungus under leaves');
  assert.equal(r.problem?.id, 'tomato_late_blight');
  assert.equal(r.problem.severe, true);
});

test('Every quick sign button (crop + one sign) leads straight to an answer', () => {
  for (const [crop, tags] of Object.entries(CROP_SYMPTOM_CHIPS)) {
    for (const tag of tags) {
      for (const lang of ['te', 'hi', 'en']) {
        const r = diagnoseOffline({ text: TAGS[tag].label[lang], lang, cropHint: crop, extraTags: [tag] });
        assert.equal(r.status, 'answer', `${crop} + ${tag} (${lang}) gave ${r.status}`);
        assert.equal(r.crop.id, crop);
      }
    }
  }
});

test('Knowledge base is complete in every language', () => {
  for (const p of PROBLEMS) {
    for (const lang of ['te', 'hi', 'en']) {
      assert.ok(p.name[lang], `${p.id} name.${lang}`);
      assert.ok(p.signs[lang], `${p.id} signs.${lang}`);
      assert.equal(p.steps[lang].length, p.steps.en.length, `${p.id} steps.${lang}`);
    }
    for (const tag of Object.keys(p.match)) assert.ok(TAGS[tag], `${p.id} uses unknown tag ${tag}`);
  }
  for (const tags of Object.values(CROP_SYMPTOM_CHIPS)) for (const t of tags) assert.ok(TAGS[t], t);
});
