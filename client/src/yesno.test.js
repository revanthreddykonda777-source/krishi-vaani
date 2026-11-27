// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yesOrNo } from './yesno.js';

test('yes in Telugu, Hindi, English and romanised', () => {
  for (const s of ['అవును', 'అవునండి సరైనది', 'हाँ', 'हां सही है', 'yes', 'Yes correct', 'haan', 'avunu', 'okay']) {
    assert.equal(yesOrNo(s), 'yes', s);
  }
});

test('no in Telugu, Hindi, English and romanised', () => {
  for (const s of ['కాదు', 'లేదు అది కాదు', 'नहीं', 'सही नहीं है', 'no', 'not correct', 'wrong', 'kaadu', 'nahi']) {
    assert.equal(yesOrNo(s), 'no', s);
  }
});

test('anything else is not treated as yes or no', () => {
  for (const s of ['', 'మిరప ఆకులు', 'कपास के पत्ते', 'my cotton leaves', 'hello']) {
    assert.equal(yesOrNo(s), null, s);
  }
});
