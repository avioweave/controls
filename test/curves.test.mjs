import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyCalibration, rescale, deadzone, curve, saturate, curvePoints, calibrationFromSamples } from '../src/index.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('rescale: each side of center on its own, unit range', () => {
  near(rescale(0.1, { center: 0.1 }), 0);
  near(rescale(0.9, { min: -0.8, max: 0.9, center: 0.05 }), 1);
  near(rescale(-0.8, { min: -0.8, max: 0.9, center: 0.05 }), -1);
  near(rescale(0.5, {}, 'unit'), 0.5);
  near(rescale(0.55, { min: 0.1, max: 1 }, 'unit'), 0.5);
  near(rescale(2, {}), 1);
});

test('dead zone: zero inside, stretched outside, both ranges', () => {
  near(deadzone(0.04, 0.05), 0);
  near(deadzone(-0.04, 0.05), 0);
  near(deadzone(1, 0.05), 1);
  near(deadzone(0.525, 0.05), 0.5);
  near(deadzone(-0.525, 0.05), -0.5);
  near(deadzone(0.03, 0.05, 'unit'), 0);
});

test('curve: ends fixed, positive = gentler near rest, negative = livelier', () => {
  for (const c of [-0.9, -0.3, 0, 0.3, 0.9]) { near(curve(1, c), 1); near(curve(-1, c), -1); near(curve(0, c), 0); }
  assert.ok(curve(0.3, 0.5) < 0.3);
  assert.ok(curve(0.3, -0.5) > 0.3);
  assert.ok(curve(-0.3, 0.5) > -0.3);
});

test('saturation reaches full early', () => {
  near(saturate(0.8, 0.8), 1);
  near(saturate(0.4, 0.8), 0.5);
});

test('applyCalibration runs in order and inverts both ranges', () => {
  near(applyCalibration(0.5, { invert: true }), -0.5);
  near(applyCalibration(0.25, { invert: true }, 'unit'), 0.75);
  near(applyCalibration(0.02, { deadzone: 0.03 }), 0);
  near(applyCalibration(NaN, {}), 0);
  const pts = curvePoints({ curve: 0.4 }, 'centered', 5);
  assert.deepEqual(pts.map((p) => p[0]), [-1, -0.5, 0, 0.5, 1]);
});

test('calibration from wizard samples', () => {
  const c = calibrationFromSamples({ rest: 0.02, low: -0.9, high: 0.95, jitter: 0.005 });
  assert.deepEqual(c, { min: -0.9, max: 0.95, center: 0.02, invert: false, deadzone: 0.02 });
  near(applyCalibration(0.95, c), 1);
  near(applyCalibration(0.02, c), 0);
  const inv = calibrationFromSamples({ rest: 0, low: 0.9, high: -0.9 });
  assert.equal(inv.invert, true);
  const u = calibrationFromSamples({ low: 0.08, high: 0.97, jitter: 0.02 }, 'unit');
  assert.deepEqual(u, { min: 0.08, max: 0.97, invert: false, deadzone: 0.04 });
});
