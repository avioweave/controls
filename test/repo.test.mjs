import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { VERSION, validateCockpitConfig, cockpitView, stepHead, cockpitBindingRows, defaultCockpitConfig, actionForControl,
  defaultCatalog, resolveBindings, eyeDefaults } from '../src/index.js';
import { LIBRARIES } from '../scripts/sync-vendor.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const walk = (d) => readdirSync(join(ROOT, d)).flatMap((n) => { const p = join(d, n); return statSync(join(ROOT, p)).isDirectory() ? walk(p) : [p]; });

test('version agrees in package.json, src/index.js and the changelog; private package', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, VERSION);
  assert.equal(pkg.private, true);
  assert.equal(pkg.name, '@avioweave/controls');
  assert.match(read('CHANGELOG.md'), new RegExp(`^## ${VERSION.replace(/\./g, '\\.')}`, 'm'));
});

test('generated docs are current', () => {
  execFileSync(process.execPath, [join(ROOT, 'scripts/defaults-doc.mjs'), '--check'], { stdio: 'pipe' });
});

test('no native dialogs, private paths or host names in shipped files', () => {
  const shipped = ['index.html', ...walk('app'), ...walk('src'), ...walk('docs'), ...walk('catalog'), 'README.md'].filter((p) => /\.(js|html|md|json|css)$/.test(p));
  const dialogs = new RegExp(['\\bal', 'ert\\(|\\bcon', 'firm\\(|\\bpro', 'mpt\\('].join(''));
  const privateBits = new RegExp(['/ho', 'me/', '|tail', 'net|\\.ts\\.', 'net|files/pri', 'vate'].join(''));
  for (const p of shipped) {
    const t = read(p);
    if (p.startsWith('app/') || p.startsWith('src/')) assert.ok(!dialogs.test(t), `${p}: native dialog`);
    assert.ok(!privateBits.test(t), `${p}: private path or host`);
  }
});

test('US spelling in docs, UI and catalog', () => {
  const british = /\b(colour|behaviour|centre|centred|licence|favourite|grey(?!hound)|calibre|organis|realis|analys(e|ing)|metre|programme)\b/i;
  for (const p of ['index.html', 'README.md', ...walk('docs'), ...walk('app'), ...walk('catalog')]) {
    if (p.endsWith('DEFAULTS.md')) continue;
    const m = read(p).match(british);
    assert.ok(!m, `${p}: "${m?.[0]}"`);
  }
});

test('brand icons are local and every vendored library is pinned', () => {
  for (const f of ['favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', 'avioweave-icon-rounded.svg']) assert.ok(existsSync(join(ROOT, 'brand', f)), f);
  for (const lib of LIBRARIES) {
    const v = read(`vendor/avioweave-${lib}/VERSION.md`);
    assert.match(v, /Commit: [0-9a-f]{40}/, lib);
    assert.ok(existsSync(join(ROOT, `vendor/avioweave-${lib}/src/index.js`)), lib);
  }
});

test('cockpit config: schema file, example from the designer, validation', () => {
  const schema = JSON.parse(read('schema/vehicle-cockpit.v1.schema.json'));
  assert.equal(schema.properties.format.const, 'avioweave-vehicle-cockpit');
  const ex = JSON.parse(read('docs/examples/light-single.cockpit.json'));
  assert.deepEqual(validateCockpitConfig(ex), []);
  for (const k of schema.required) assert.ok(k in ex, `example has ${k}`);
  assert.ok(validateCockpitConfig({ format: 'x' }).length >= 3);
  assert.ok(validateCockpitConfig({ ...ex, eye: { ...ex.eye, fov: 5 } }).some((p) => /fov/.test(p.path)));
  assert.ok(validateCockpitConfig({ ...ex, eye: { ...ex.eye, limits: { yaw: [10, -10] } } }).some((p) => /limits.yaw/.test(p.path)));
});

test('cockpit camera: look, limits, hat views, recenter', () => {
  const cfg = defaultCockpitConfig('aircraft/fixed-wing/light-single');
  assert.deepEqual(cfg.eye.limits, eyeDefaults('aircraft').limits);
  let v = cockpitView(cfg, {});
  assert.equal(v.pitch, -8);
  assert.equal(v.fov, 60);
  assert.deepEqual(v.position, [0, 0, 0]);
  v = cockpitView(cfg, { yaw: 400, pitch: -200, x: 9 });
  assert.equal(v.yaw, 150, 'clamped to the yaw limit');
  assert.equal(v.pitch, -60);
  assert.equal(v.position[0], 0.15, 'lean clamped');
  let head = stepHead({}, { lookX: 1, dt: 0.5 }, cfg);
  assert.equal(head.yaw, 60);
  head = stepHead(head, { hat: 'left' }, cfg);
  assert.equal(head.yaw, -90);
  head = stepHead(head, { recenter: true }, cfg);
  assert.deepEqual(head, { yaw: 0, pitch: 0, x: 0, y: 0, z: 0 });
  assert.equal(cockpitView(null), null);
});

test('cockpit binding rows: on-screen controls -> actions -> what is bound', () => {
  const c = defaultCatalog();
  const ex = JSON.parse(read('docs/examples/light-single.cockpit.json'));
  const yoke = { id: 'yoke/294b:1900/1', class: 'yoke', name: 'Yoke 1' };
  const rows = cockpitBindingRows(ex, [{ device: yoke, bindings: resolveBindings(c, {}, ex.vehicleType, yoke) }], c);
  const master = rows.find((r) => r.control.field === 'master');
  assert.equal(master.action, 'electrical.battery');
  assert.deepEqual(master.inputs.map((i) => i.input.control), ['switch:BAT']);
  assert.equal(actionForControl({ type: 'gear-lights' }, { id: 'handle' }), 'flight.gear');
  assert.equal(actionForControl({ type: 'x' }, { id: 'baro', field: 'baro' }), null);
});
