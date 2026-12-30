import assert from 'node:assert/strict';
import test from 'node:test';
import { GALA_TARGET_MS, getCountdownParts, padTwo } from './countdown.ts';

test('getCountdownParts computes exact days, hours, minutes, and seconds before gala', () => {
  const offset = ((3 * 86400) + (5 * 3600) + (12 * 60) + 49) * 1000;
  const parts = getCountdownParts(GALA_TARGET_MS - offset, GALA_TARGET_MS);
  assert.deepEqual(parts, {
    days: 3,
    hours: 5,
    minutes: 12,
    seconds: 49,
    isComplete: false,
  });
});

test('getCountdownParts clamps cleanly to zero once gala date passes', () => {
  const parts = getCountdownParts(GALA_TARGET_MS + 5000, GALA_TARGET_MS);
  assert.deepEqual(parts, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isComplete: true,
  });
});

test('padTwo pads single digits with leading zero', () => {
  assert.equal(padTwo(0), '00');
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(42), '42');
  assert.equal(padTwo(178), '178');
});
