const test = require('node:test');
const assert = require('node:assert');
const { isDistracting, nextMood, faceFor } = require('./mood');

const config = { moodLostPerCheck: 8, moodGainedPerCheck: 4 };

test('spots a distraction regardless of capitals', () => {
  assert.ok(isDistracting('chrome | Cats - YouTube', ['youtube']));
  assert.ok(!isDistracting('Code | main.js', ['youtube']));
});

test('mood stays between 0 and 100', () => {
  assert.strictEqual(nextMood(3, true, config), 0);
  assert.strictEqual(nextMood(99, false, config), 100);
});

test('face matches mood', () => {
  assert.strictEqual(faceFor(100), 'happy');
  assert.strictEqual(faceFor(50), 'worried');
  assert.strictEqual(faceFor(10), 'devastated');
});
