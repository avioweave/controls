import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exportProfile, parseDocument, applyDocument, migrate, validateDocument, encodeShare, decodeShare, fileNameFor,
  FormatError, ProfileStore, memoryBackend, defaultCatalog, emptyProfile, defaultCockpitConfig } from '../src/index.js';

const c = defaultCatalog();
const LS = 'aircraft/fixed-wing/light-single';
const Y1 = 'yoke/294b:1900/1', Y2 = 'yoke/294b:1900/2';
const now = new Date('2026-12-29T12:00:00Z');

function sample() {
  return {
    devices: { [Y1]: { class: 'yoke', name: 'Yoke 1', vendorId: 0x294b, productId: 0x1900, instance: 1, calibration: { 'axis:roll': { center: 0.02, deadzone: 0.04 } } } },
    overrides: {
      [LS]: { keyboard: { 'flight.pitch': [{ control: 'key:KeyI', value: -1 }] }, yoke: { 'flight.flaps': null }, [Y1]: { 'camera.toggle-view': [{ control: 'button:9' }] } },
      'ground/car': { keyboard: { 'ground.horn': [{ control: 'key:KeyH' }] } },
    },
    cockpits: { [LS]: defaultCockpitConfig(LS, 'Trainer') },
    settings: { vehicle: LS },
  };
}

test('export everything and import it back: identical', () => {
  const doc = exportProfile(sample(), { now });
  assert.equal(doc.format, 'avioweave-controls');
  assert.equal(doc.version, 1);
  assert.equal(doc.kind, 'all');
  const text = JSON.stringify(doc, null, 2);
  const { doc: back, steps } = parseDocument(text, c);
  assert.deepEqual(steps, []);
  const { profile } = applyDocument(emptyProfile(), back, { mode: 'replace' });
  assert.deepEqual(profile, sample());
  // and exporting again gives the same text
  assert.equal(JSON.stringify(exportProfile(profile, { now }), null, 2), text);
});

test('export one vehicle type, then import it into another profile', () => {
  const doc = exportProfile(sample(), { kind: 'vehicle', vehicle: LS, now });
  assert.deepEqual(Object.keys(doc.overrides), [LS]);
  assert.ok(doc.cockpits[LS]);
  const other = { ...emptyProfile(), overrides: { [LS]: { keyboard: { 'flight.roll': [{ control: 'key:KeyJ', value: -1 }] } } } };
  const merged = applyDocument(other, parseDocument(doc, c).doc).profile;
  assert.ok(merged.overrides[LS].keyboard['flight.roll'] && merged.overrides[LS].keyboard['flight.pitch'], 'merge keeps both');
  const replaced = applyDocument(other, parseDocument(doc, c).doc, { mode: 'replace' }).profile;
  assert.equal(replaced.overrides[LS].keyboard['flight.roll'], undefined, 'replace clears the vehicle first');
  assert.deepEqual(replaced.overrides[LS], sample().overrides[LS]);
});

test('export one controller (with its class-wide entries) and move it to the second identical yoke', () => {
  const doc = exportProfile(sample(), { kind: 'device', device: Y1, now });
  assert.equal(doc.scope.class, 'yoke');
  assert.deepEqual(Object.keys(doc.overrides[LS]).sort(), ['yoke', Y1].sort());
  assert.equal(doc.overrides['ground/car'], undefined, 'keyboard entries stay out');
  assert.ok(doc.devices[Y1].calibration['axis:roll']);
  const { profile, summary } = applyDocument(emptyProfile(), parseDocument(doc, c).doc, { targetDevice: Y2 });
  assert.ok(profile.overrides[LS][Y2]['camera.toggle-view']);
  assert.equal(profile.overrides[LS][Y1], undefined);
  assert.equal(profile.devices[Y2].calibration['axis:roll'].deadzone, 0.04);
  assert.equal(summary.devices, 1);
  // class-only export
  const cls = exportProfile(sample(), { kind: 'device', device: 'keyboard', now });
  assert.deepEqual(Object.keys(cls.overrides).sort(), [LS, 'ground/car'].sort());
  assert.match(fileNameFor(doc), /^avioweave-controls-yoke-294b-1900-1-2026-12-29\.json$/);
});

test('migration from the draft version 0 shape', () => {
  const v0 = { format: 'avioweave-controls', version: 0, bindings: [
    { vehicle: LS, device: 'keyboard', action: 'flight.pitch', inputs: [{ control: 'key:KeyI', value: -1 }] },
    { vehicle: LS, device: 'yoke', action: 'flight.flaps', inputs: null }],
    calibration: { [Y1]: { 'axis:roll': { deadzone: 0.05 } } } };
  const { doc, steps } = migrate(v0);
  assert.deepEqual(steps, ['0 -> 1']);
  assert.equal(doc.version, 1);
  assert.deepEqual(doc.overrides[LS].keyboard['flight.pitch'], [{ control: 'key:KeyI', value: -1 }]);
  assert.equal(doc.overrides[LS].yoke['flight.flaps'], null);
  assert.equal(doc.devices[Y1].class, 'yoke');
  assert.deepEqual(validateDocument(doc, c), []);
});

test('bad files explain themselves', () => {
  assert.throws(() => parseDocument('{nope', c), /not valid JSON/);
  assert.throws(() => parseDocument({ format: 'other', version: 1 }, c), /not an AvioWeave Controls file/);
  assert.throws(() => parseDocument({ format: 'avioweave-controls', version: 9, kind: 'all' }, c), /version 9/);
  try {
    parseDocument({ format: 'avioweave-controls', version: 1, kind: 'all', overrides: { [LS]: { keyboard: { 'no.such': [{ control: 'key:KeyQ' }], 'flight.roll': [{ control: 'wat' }] } } } }, c);
    assert.fail('should throw');
  } catch (e) {
    assert.ok(e instanceof FormatError);
    assert.equal(e.problems.length, 2);
    assert.match(e.problems.map((p) => p.message).join(' '), /unknown action "no.such"/);
  }
});

test('share links round-trip', async () => {
  const doc = exportProfile(sample(), { kind: 'vehicle', vehicle: LS, now });
  const s = await encodeShare(doc);
  assert.match(s, /^[zj][A-Za-z0-9_-]+$/);
  assert.deepEqual(await decodeShare(s), doc);
});

test('store: edit, reset, autosave, import/export through the store', async () => {
  const backend = memoryBackend();
  const store = new ProfileStore({ backend, autosaveMs: 10, catalog: c });
  await store.load();
  store.setBinding(LS, 'keyboard', 'flight.pitch', [{ control: 'key:KeyI', value: -1 }]);
  store.setCalibration(Y1, 'axis:roll', { deadzone: 0.1 });
  store.setCockpit(LS, defaultCockpitConfig(LS));
  await new Promise((r) => setTimeout(r, 40));
  assert.ok(backend.peek().overrides[LS].keyboard['flight.pitch'], 'autosaved');
  const again = await new ProfileStore({ backend, catalog: c }).load();
  assert.deepEqual(again.profile, store.profile);
  assert.equal(store.resetAction(LS, 'keyboard', 'flight.pitch'), true);
  assert.equal(store.profile.overrides[LS], undefined, 'empty tables are tidied away');
  store.setBinding('ground/car', Y1, 'ground.horn', [{ control: 'button:1' }]);
  store.resetDevice(Y1);
  assert.deepEqual(store.calibrationOf(Y1), {});
  assert.equal(store.profile.overrides['ground/car'], undefined);
  assert.throws(() => store.setCockpit(LS, { format: 'x' }), /not valid/);
  const doc = again.export({ kind: 'all' });
  const fresh = new ProfileStore({ backend: memoryBackend(), catalog: c });
  const { summary } = fresh.import(JSON.stringify(doc));
  assert.equal(summary.actions, 1);
  assert.deepEqual(fresh.profile.overrides, again.profile.overrides);
});
