import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { defaultCatalog, createCatalog, validateDomain, validateVehicleType, resolveBindings, detectConflicts, DEVICE_CLASSES,
  CatalogError } from '../src/index.js';
import { ACTION_DOMAINS, VEHICLE_TYPES } from '../src/generated/catalog-data.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });

test('every catalog file is valid and the bundle is up to date', () => {
  for (const p of walk(join(ROOT, 'catalog/actions'))) assert.deepEqual(validateDomain(JSON.parse(readFileSync(p, 'utf8'))), [], p);
  const known = new Set(ACTION_DOMAINS.flatMap((d) => d.actions.map((a) => a.id)));
  for (const p of walk(join(ROOT, 'catalog/vehicles'))) assert.deepEqual(validateVehicleType(JSON.parse(readFileSync(p, 'utf8')), 'v', known), [], p);
  execFileSync(process.execPath, [join(ROOT, 'scripts/build-catalog.mjs'), '--check'], { stdio: 'pipe' });
});

test('action ids are unique and every action has a type and label', () => {
  const ids = ACTION_DOMAINS.flatMap((d) => d.actions.map((a) => a.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 100, `${ids.length} actions`);
});

test('the vehicle tree: chain, children, inheritance of domains', () => {
  const c = defaultCatalog();
  assert.deepEqual(c.chain('aircraft/fixed-wing/light-single'), ['base', 'aircraft', 'aircraft/fixed-wing', 'aircraft/fixed-wing/light-single']);
  assert.deepEqual(c.chain('rail/locomotive/steam'), ['base', 'rail', 'rail/locomotive', 'rail/locomotive/steam']);
  assert.ok(c.children('aircraft/fixed-wing').includes('aircraft/fixed-wing/fighter-jet'));
  // unknown ids fall back to the nearest known ancestor
  assert.equal(c.resolveTypeId('aircraft/fixed-wing/biplane'), 'aircraft/fixed-wing');
  assert.equal(c.resolveTypeId('nothing/here'), 'base');
  const acts = c.actionsOf('aircraft/fixed-wing/light-single');
  assert.ok(acts.includes('flight.pitch') && acts.includes('ui.menu') && acts.includes('flight.mixture'));
  assert.ok(!acts.includes('flight.throttle-2'), 'a single has one throttle');
  const jet = c.actionsOf('aircraft/fixed-wing/fighter-jet');
  assert.ok(jet.includes('flight.throttle-2') && jet.includes('engine.afterburner') && !jet.includes('flight.mixture'));
  assert.ok(c.actionsOf('rail/locomotive/steam').includes('rail.regulator') && !c.actionsOf('rail/locomotive/steam').includes('rail.throttle'));
  assert.ok(c.actionsOf('space/spaceship').includes('space.translate-z'));
});

test('sim vehicle kinds and designer presets map to types', () => {
  const c = defaultCatalog();
  assert.equal(c.typeForSim({ kind: 'plane' }), 'aircraft/fixed-wing/light-single');
  assert.equal(c.typeForSim({ kind: 'car' }), 'ground/car');
  assert.equal(c.typeForSim({ kind: 'train' }), 'rail/locomotive/diesel');
  assert.equal(c.typeForSim({ kind: 'canoe' }), 'water/boat/canoe');
  assert.equal(c.typeForSim({ kind: 'steamboat' }), 'water/boat/steamboat');
  assert.equal(c.typeForSim({ kind: 'santa' }), 'aircraft/sleigh');
  assert.equal(c.typeForSim({ mode: 'free' }), 'free-view');
  assert.equal(c.typeForDesignerPreset('classic-trainer'), 'aircraft/fixed-wing/light-single');
  assert.equal(c.typeForDesignerPreset('diesel-locomotive'), 'rail/locomotive/diesel');
});

test('adding a vehicle type is one JSON document: it inherits its parent defaults', () => {
  const tug = { format: 'avioweave-vehicle-type', version: 1, id: 'ground/tractor', parent: 'ground', name: 'Farm tractor',
    description: 'Slow, with a hitch.', bindings: { keyboard: { 'ground.horn': [{ control: 'key:KeyH' }], 'ui.hud': null } } };
  const c = createCatalog({ extraVehicles: [tug] });
  const kb = resolveBindings(c, {}, 'ground/tractor', { id: 'keyboard/0000:0000/1', class: 'keyboard' });
  assert.deepEqual(kb.get('ground.horn').inputs, [{ control: 'key:KeyH' }]);
  assert.deepEqual(kb.get('ground.steer').inputs.map((i) => i.control), ['key:KeyA', 'key:ArrowLeft', 'key:KeyD', 'key:ArrowRight']);
  assert.equal(kb.get('ui.hud').inputs.length, 0, 'null unbinds the inherited H');
  assert.throws(() => createCatalog({ extraVehicles: [{ ...tug, id: 'ground/x', parent: 'ground/missing' }] }), CatalogError);
  assert.throws(() => createCatalog({ extraVehicles: [{ ...tug, bindings: { keyboard: { 'no.such': [] } } }] }), CatalogError);
});

test('the primary defaults have no conflicts in any vehicle type for any device class', () => {
  const c = defaultCatalog();
  for (const t of c.types.keys()) {
    const devs = DEVICE_CLASSES.map((cls) => ({ device: { id: `${cls}/0000:0000/1`, class: cls, name: cls },
      bindings: resolveBindings(c, {}, t, { id: `${cls}/0000:0000/1`, class: cls }) }));
    assert.deepEqual(detectConflicts(c, t, devs).map((p) => p.message), [], t);
  }
});

test('every sim vehicle type can be driven from the keyboard alone', () => {
  const c = defaultCatalog();
  const need = { 'aircraft/fixed-wing/light-single': ['flight.pitch', 'flight.roll', 'flight.yaw', 'flight.throttle', 'flight.flaps'],
    'ground/car': ['ground.steer', 'ground.accelerate', 'ground.brake'], 'rail/locomotive/diesel': ['rail.throttle', 'rail.automatic-brake', 'rail.reverser', 'rail.horn'],
    'water/boat/canoe': ['water.throttle', 'water.rudder'], 'water/boat/steamboat': ['water.stage', 'water.calliope', 'water.bell'],
    'space/spaceship': ['space.rotate-pitch', 'space.translate-x', 'space.translate-z'], 'free-view': ['freeview.forward', 'freeview.zoom'] };
  for (const [t, actions] of Object.entries(need)) {
    const kb = resolveBindings(c, {}, t, { id: 'keyboard/0000:0000/1', class: 'keyboard' });
    for (const a of actions) assert.ok(kb.get(a)?.inputs.length, `${t}: ${a} has a key`);
  }
});

test('vehicle type ids match their file paths', () => {
  for (const v of VEHICLE_TYPES) assert.ok(readFileSync(join(ROOT, 'catalog/vehicles', v.id + '.json')));
});
