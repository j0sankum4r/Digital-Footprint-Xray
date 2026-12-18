const assert = require('node:assert');
const X = require('../core');

const report = X.buildJsonReport(
  { isJpeg: true, gps: true, captureTime: true, make: true, model: false },
  { email: true, phone: false, address: true }
);

assert.strictEqual(report.version, 1);
assert.strictEqual(report.score, 20);
assert.strictEqual(report.penalty, 80);
assert.deepStrictEqual(report.hits, ['gps', 'captureTime', 'device', 'email', 'address']);
assert.strictEqual(report.photo.gps, true);
assert.strictEqual(report.bio.phone, false);

const clean = X.buildJsonReport(
  { isJpeg: true, gps: false, captureTime: false, make: false, model: false },
  { email: false, phone: false, address: false }
);
assert.strictEqual(clean.score, 100);
assert.deepStrictEqual(clean.hits, []);

console.log('core tests passed');
