// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sprayAdvice } from './weather.js';

test('rain likely soon → do not spray', () => {
  assert.equal(sprayAdvice({ rainChance: [10, 20, 70], windKmh: [5] }).verdict, 'rain');
  assert.equal(sprayAdvice({ rainChance: [0], rainMm: [0, 1.2], windKmh: [5] }).verdict, 'rain');
});

test('rain only after 6 hours does not block spraying now', () => {
  assert.equal(sprayAdvice({ rainChance: [0, 0, 0, 0, 0, 0, 90], windKmh: [5] }).verdict, 'ok');
});

test('strong wind → do not spray', () => {
  const r = sprayAdvice({ rainChance: [0, 0], windKmh: [8, 22, 10] });
  assert.equal(r.verdict, 'wind');
  assert.equal(r.wind, 22);
});

test('calm and dry → ok, and very hot is flagged', () => {
  assert.deepEqual(sprayAdvice({ rainChance: [5, 10], windKmh: [6, 7], tempC: 37 }), { verdict: 'ok', wind: 7, hot: true });
  assert.equal(sprayAdvice({ rainChance: [], windKmh: [] }).verdict, 'ok');
});
