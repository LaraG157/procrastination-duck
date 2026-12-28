const test = require('node:test');
const assert = require('node:assert');
const { dayKey, record } = require('./stats');
const { page } = require('./server');

test('adds up time for a day', () => {
  const stats = {};
  record(stats, '2026-01-01', 3, null);
  record(stats, '2026-01-01', 3, 'youtube');
  record(stats, '2026-01-01', 3, 'youtube');
  assert.deepStrictEqual(stats['2026-01-01'], { focused: 3, distracted: 6, sites: { youtube: 6 } });
});

test('uses the local date', () => {
  assert.strictEqual(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});

test('shows the stats on the page', () => {
  const html = page({ '2026-01-01': { focused: 120, distracted: 60, sites: { reddit: 60 } } });
  assert.match(html, /2 min/);
  assert.match(html, /reddit \(1 min\)/);
});
