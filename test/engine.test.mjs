import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultCatalog, resolveBindings, ActionEngine, mapAxis } from '../src/index.js';

const c = defaultCatalog();
const LS = 'aircraft/fixed-wing/light-single';

/** A tiny rig: one device of a class with the vehicle's bindings (plus optional overrides), frames set by hand. */
function rig(vehicle, devices, overrides = {}) {
  const e = new ActionEngine(c);
  e.setVehicle(vehicle);
  const list = devices.map((d) => ({ device: d, bindings: resolveBindings(c, overrides, vehicle, d), frame: {} }));
  return {
    e, list,
    step(frames, dt = 0.1) {
      list.forEach((d, i) => { d.frame = frames[i] ?? d.frame; });
      return e.step(list, dt);
    },
  };
}
const KB = { id: 'keyboard/0000:0000/1', class: 'keyboard' };
const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} vs ${b}`);

test('mapAxis covers centered and unit controls, halves and invert', () => {
  near(mapAxis(0.5, 'centered', 'axis'), 0.5);
  near(mapAxis(0.5, 'unit', 'axis'), 0);
  near(mapAxis(1, 'unit', 'axis'), 1);
  near(mapAxis(-0.6, 'centered', 'half', { range: 'lower' }), 0.6);
  near(mapAxis(0.6, 'centered', 'half', { range: 'lower' }), 0);
  near(mapAxis(0, 'centered', 'half'), 0.5);
  near(mapAxis(0.2, 'unit', 'half', { invert: true }), 0.8);
});

test('keyboard push on spring axes: W pushes the nose down, release springs back', () => {
  const r = rig(LS, [KB]);
  assert.equal(r.step([{ 'key:KeyW': 1 }]).values['flight.pitch'], -1);
  assert.equal(r.step([{ 'key:KeyS': 1 }]).values['flight.pitch'], 1);
  assert.equal(r.step([{}]).values['flight.pitch'], 0);
});

test('keyboard rate on held axes: throttle climbs at 0.6 per second and stays', () => {
  const r = rig(LS, [KB]);
  for (let i = 0; i < 10; i++) r.step([{ 'key:ShiftLeft': 1 }], 0.1);
  near(r.e.values['flight.throttle'], 0.6);
  r.step([{}], 1);
  near(r.e.values['flight.throttle'], 0.6);
  for (let i = 0; i < 30; i++) r.step([{ 'key:ShiftLeft': 1 }], 0.1);
  assert.equal(r.e.values['flight.throttle'], 1, 'clamped at full');
  near(r.e.values['flight.mixture'], 1, 0) ;
});

test('switch actions: next/prev clamp, wrap, momentary press events, toggles', () => {
  const r = rig(LS, [KB]);
  const flaps = () => r.e.values['flight.flaps'];
  assert.equal(flaps(), 0);
  let res = r.step([{ 'key:F7': 1 }]);
  assert.equal(flaps(), 10);
  assert.ok(res.events.some((e) => e.action === 'flight.flaps' && e.type === 'change' && e.value === 10));
  r.step([{ 'key:F7': 1 }]);   // still held: no second step
  assert.equal(flaps(), 10);
  for (let i = 0; i < 5; i++) { r.step([{ 'key:F7': 1 }]); r.step([{}]); }
  assert.equal(flaps(), 30, 'stops at the last detent');
  r.step([{ 'key:F6': 1 }]);
  assert.equal(flaps(), 20);
  res = r.step([{ 'key:KeyC': 1 }]);
  assert.ok(res.events.some((e) => e.action === 'camera.toggle-view' && e.type === 'press'));
  res = r.step([{ 'key:KeyC': 1 }]);
  assert.ok(!res.events.some((e) => e.action === 'camera.toggle-view'), 'held: no repeat');
  r.step([{ 'key:Period': 1 }]);
  assert.equal(r.e.values['flight.parking-brake'], true);
  r.step([{}]); r.step([{ 'key:Period': 1 }]);
  assert.equal(r.e.values['flight.parking-brake'], false);
  // the reverser wraps on the rail keyboard X
  const t = rig('rail/locomotive/diesel', [KB]);
  assert.equal(t.e.values['rail.reverser'], 'forward');
  t.step([{ 'key:KeyX': 1 }]);
  assert.equal(t.e.values['rail.reverser'], 'reverse');
});

test('shift layers: Alt+A is autopilot and suppresses plain A roll while Alt is held', () => {
  const r = rig(LS, [KB]);
  const res = r.step([{ 'key:AltLeft': 1, 'key:KeyA': 1 }]);
  assert.equal(r.e.values['flight.autopilot'], true);
  assert.equal(r.e.values['flight.roll'], 0, 'A did not roll');
  assert.ok(res.events.some((e) => e.action === 'flight.autopilot'));
  r.step([{ 'key:KeyA': 1 }]);
  assert.equal(r.e.values['flight.roll'], -1);
});

test('step actions: one per press plus auto-repeat while held; encoders count clicks', () => {
  const r = rig(LS, [KB]);
  let res = r.step([{ 'key:Equal': 1 }], 0.05);
  assert.equal(res.values['camera.zoom'], 1);
  res = r.step([{ 'key:Equal': 1 }], 0.05);
  assert.equal(res.values['camera.zoom'], 0);
  let repeats = 0;
  for (let i = 0; i < 20; i++) repeats += r.step([{ 'key:Equal': 1 }], 0.05).values['camera.zoom'];
  assert.ok(repeats >= 3 && repeats <= 6, `${repeats} repeats in 1 s`);
  const knob = { id: 'knob/16d0:0e8a/1', class: 'knob' };
  const k = rig(LS, [knob]);
  res = k.step([{ 'encoder:outer': -2 }]);
  assert.equal(res.values['camera.zoom'], -2);
  k.step([{ 'encoder:inner': 5 }]);
  near(k.e.values['flight.trim-pitch'], 0.1);
});

test('hardware: yoke axes, switches follow, key maps to magnetos; pedals; quadrant levers, gear and zones', () => {
  const yoke = { id: 'yoke/294b:1900/1', class: 'yoke' };
  const pedals = { id: 'rudder-pedals/06a3:0763/1', class: 'rudder-pedals' };
  const quad = { id: 'throttle-quadrant/294b:1901/1', class: 'throttle-quadrant' };
  const r = rig(LS, [yoke, pedals, quad]);
  const R = { $ranges: { 'axis:roll': 'centered', 'axis:pitch': 'centered' } };
  const Q = { $ranges: { 'axis:lever-1': 'unit', 'axis:lever-2': 'unit', 'axis:lever-3': 'unit' } };
  const P = { $ranges: { 'axis:rudder': 'centered', 'axis:left-brake': 'unit', 'axis:right-brake': 'unit' } };
  r.step([{ ...R, 'axis:roll': 1, 'axis:pitch': 0.01, 'switch:BAT': true, 'select:magneto': 'BOTH', 'hat:0': 'left' },
    { ...P, 'axis:rudder': -1, 'axis:left-brake': 0.5, 'axis:right-brake': 0 },
    { ...Q, 'axis:lever-1': 0.75, 'axis:lever-2': 1, 'axis:lever-3': 0.25, 'select:gear': 'down' }]);
  const v = r.e.values;
  assert.equal(v['flight.roll'], 1);
  assert.equal(v['flight.pitch'], 0, 'inside the default dead zone');
  assert.equal(v['electrical.battery'], true);
  assert.equal(v['engine.magnetos'], 'both');
  assert.equal(v['camera.look'], 'left');
  assert.equal(v['flight.yaw'], -1);
  assert.ok(v['flight.brake-left'] > 0.45 && v['flight.brake-left'] < 0.5);
  near(v['flight.throttle'], 0.75);
  near(v['flight.prop'], 1);
  near(v['flight.mixture'], 0.25);
  // flip the battery switch off on the yoke: the toggle follows
  r.step([{ ...R, 'axis:roll': 0, 'switch:BAT': false, 'select:magneto': 'START' }, null, null]);
  assert.equal(r.e.values['electrical.battery'], false);
  assert.equal(r.e.values['engine.magnetos'], 'start');
  // diesel: lever 1 in zones picks the notch
  const t = rig('rail/locomotive/diesel', [quad]);
  t.step([{ ...Q, 'axis:lever-1': 0.5 }]);
  assert.equal(t.e.values['rail.throttle'], 4);
  t.step([{ ...Q, 'axis:lever-1': 1 }]);
  assert.equal(t.e.values['rail.throttle'], 8);
});

test('spring axes take the biggest deflection; held axes: last moved wins', () => {
  const yoke = { id: 'yoke/294b:1900/1', class: 'yoke' };
  const r = rig(LS, [KB, yoke]);
  const R = { $ranges: { 'axis:roll': 'centered', 'axis:pitch': 'centered' } };
  r.step([{ 'key:KeyD': 1 }, { ...R, 'axis:roll': -0.3 }]);
  assert.equal(r.e.values['flight.roll'], 1);
  r.step([{}, { ...R, 'axis:roll': -0.5 }]);
  assert.ok(r.e.values['flight.roll'] < -0.3);
  const quad = { id: 'throttle-quadrant/294b:1901/1', class: 'throttle-quadrant' };
  const Q = { $ranges: { 'axis:lever-1': 'unit' } };
  const q = rig(LS, [KB, quad]);
  q.step([{}, { ...Q, 'axis:lever-1': 0.2 }]);
  near(q.e.values['flight.throttle'], 0.2);
  for (let i = 0; i < 5; i++) q.step([{ 'key:KeyR': 1 }, { ...Q, 'axis:lever-1': 0.2 }], 0.1);
  near(q.e.values['flight.throttle'], 0.5, 1e-6);
  q.step([{}, { ...Q, 'axis:lever-1': 0.9 }]);
  near(q.e.values['flight.throttle'], 0.9);
});

test('setVehicle resets values; set() from outside', () => {
  const r = rig(LS, [KB]);
  r.e.set('flight.throttle', 0.4);
  assert.equal(r.e.values['flight.throttle'], 0.4);
  r.e.set('flight.flaps', 20);
  assert.equal(r.e.values['flight.flaps'], 20);
  r.e.setVehicle('ground/car');
  assert.equal(r.e.values['flight.throttle'], undefined);
  assert.equal(r.e.values['ground.accelerate'], 0);
});
