import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultCatalog, resolveBindings, detectConflicts, describeInput, inputMode, unboundActions } from '../src/index.js';

const c = defaultCatalog();
const KB = { id: 'keyboard/0000:0000/1', class: 'keyboard', name: 'Keyboard' };
const YOKE1 = { id: 'yoke/294b:1900/1', class: 'yoke', name: 'Yoke 1' };
const YOKE2 = { id: 'yoke/294b:1900/2', class: 'yoke', name: 'Yoke 2' };
const LS = 'aircraft/fixed-wing/light-single';

test('defaults inherit down the tree and children override', () => {
  const kb = resolveBindings(c, {}, LS, KB);
  assert.equal(kb.get('flight.pitch').source.type, 'aircraft');
  assert.equal(kb.get('flight.flaps').source.type, 'aircraft/fixed-wing');
  assert.equal(kb.get('flight.gear').inputs.length, 0, 'fixed gear: G unbound at light-single');
  assert.equal(kb.get('ui.menu').source.type, 'base');
  const jet = resolveBindings(c, {}, 'aircraft/fixed-wing/fighter-jet', KB);
  assert.deepEqual(jet.get('flight.gear').inputs.map((i) => i.control), ['key:KeyG']);
});

test('user overrides beat every default; deeper user levels beat shallower; device id beats class', () => {
  const overrides = {
    base: { keyboard: { 'flight.brakes': [{ control: 'key:KeyB' }] } },
    aircraft: { keyboard: { 'flight.pitch': [{ control: 'key:KeyI', value: -1 }, { control: 'key:KeyK', value: 1 }] } },
    [LS]: { keyboard: { 'flight.pitch': [{ control: 'key:KeyT', value: -1 }] }, yoke: { 'flight.roll': [{ control: 'axis:roll', invert: true }] },
      'yoke/294b:1900/2': { 'flight.roll': [{ control: 'axis:pitch' }] } },
  };
  const kb = resolveBindings(c, overrides, LS, KB);
  assert.deepEqual(kb.get('flight.pitch').inputs, [{ control: 'key:KeyT', value: -1 }]);
  assert.deepEqual(kb.get('flight.brakes').inputs, [{ control: 'key:KeyB' }], 'a base-level user choice beats the aircraft default');
  assert.equal(kb.get('flight.brakes').source.kind, 'user');
  const fw = resolveBindings(c, overrides, 'aircraft/fixed-wing', KB);
  assert.deepEqual(fw.get('flight.pitch').inputs.map((i) => i.control), ['key:KeyI', 'key:KeyK']);
  // two identical yokes: one gets its own table
  assert.deepEqual(resolveBindings(c, overrides, LS, YOKE1).get('flight.roll').inputs, [{ control: 'axis:roll', invert: true }]);
  assert.deepEqual(resolveBindings(c, overrides, LS, YOKE2).get('flight.roll').inputs, [{ control: 'axis:pitch' }]);
  // overrides of actions a vehicle doesn't have are ignored there
  const car = resolveBindings(c, overrides, 'ground/car', KB);
  assert.equal(car.has('flight.brakes'), false);
});

test('conflict detection: duplicates, halves, hats, modifiers, impossible modes', () => {
  const kb = (t) => detectConflicts(c, LS, [{ device: KB, bindings: resolveBindings(c, { [LS]: { keyboard: t } }, LS, KB) }]);
  const dup = kb({ 'flight.gear': [{ control: 'key:KeyW', mode: 'next' }] });
  assert.equal(dup.length, 1);
  assert.equal(dup[0].level, 'warning');
  assert.match(dup[0].message, /W is bound to both|key:KeyW is bound to both/);
  assert.deepEqual(dup[0].actions.sort(), ['flight.gear', 'flight.pitch']);
  // the same key with a modifier is a different layer: no conflict, but the modifier note appears if Alt does something
  assert.deepEqual(kb({ 'flight.gear': [{ control: 'key:KeyW', mode: 'next', modifiers: ['key:AltLeft'] }] }), []);
  const modNote = kb({ 'flight.gear': [{ control: 'key:KeyW', mode: 'next', modifiers: ['key:KeyQ'] }] });
  assert.equal(modNote.length, 1);
  assert.equal(modNote[0].level, 'info');
  // impossible: a whole hat on an axis action
  const bad = detectConflicts(c, LS, [{ device: YOKE1, bindings: resolveBindings(c, { [LS]: { yoke: { 'flight.roll': [{ control: 'hat:0' }] } } }, LS, YOKE1) }]);
  assert.ok(bad.some((p) => p.level === 'error' && /hat can't drive a axis/.test(p.message)), JSON.stringify(bad));
  // whole hat vs a hat direction overlap; two different directions don't
  const hats = detectConflicts(c, LS, [{ device: YOKE1, bindings: resolveBindings(c, { [LS]: { yoke: { 'camera.recenter': [{ control: 'hat:0:up' }] } } }, LS, YOKE1) }]);
  assert.ok(hats.some((p) => p.level === 'warning' && p.actions.includes('camera.look')));
  const halves = detectConflicts(c, 'ground/car', [{ device: YOKE1, bindings: resolveBindings(c, {}, 'ground/car', YOKE1) }]);
  assert.deepEqual(halves, [], 'yoke pitch upper/lower halves for gas and brake');
});

test('input modes: inferred and refused', () => {
  assert.equal(inputMode(c.action('flight.pitch'), { control: 'key:KeyW' }), 'push');
  assert.equal(inputMode(c.action('flight.throttle'), { control: 'key:KeyR' }), 'rate');
  assert.equal(inputMode(c.action('flight.throttle'), { control: 'axis:lever-1' }), 'direct');
  assert.equal(inputMode(c.action('flight.gear'), { control: 'select:gear' }), 'map');
  assert.equal(inputMode(c.action('lights.nav'), { control: 'switch:NAV' }), 'follow');
  assert.equal(inputMode(c.action('rail.throttle'), { control: 'axis:lever-1' }), 'zones');
  assert.equal(inputMode(c.action('camera.zoom'), { control: 'encoder:outer' }), 'step');
  assert.equal(inputMode(c.action('camera.look'), { control: 'hat:0' }), 'direct');
  assert.equal(inputMode(c.action('flight.roll'), { control: 'hat:0' }), null);
  assert.equal(inputMode(c.action('flight.pitch'), { control: 'key:KeyW', mode: 'zones' }), null);
});

test('describeInput and unbound actions', () => {
  assert.equal(describeInput({ control: 'key:F7', mode: 'next' }), 'F7 (next)');
  assert.equal(describeInput({ control: 'key:KeyA', modifiers: ['key:AltLeft'] }), 'Alt+A');
  assert.equal(describeInput({ control: 'axis:pitch', range: 'upper', invert: true }), 'axis pitch (upper half, inverted)');
  assert.equal(describeInput({ control: 'hat:0:up' }), 'hat 0 up');
  const unbound = unboundActions(c, LS, [{ device: KB, bindings: resolveBindings(c, {}, LS, KB) }]);
  assert.ok(unbound.includes('flight.gear') && !unbound.includes('flight.pitch'));
});
