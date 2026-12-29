// Headless browser test of the Controls app: a simulated keyboard (Playwright) and a fake Gamepad API device
// (init script), then the library mocks (?mock=1) for the USB families.
//   NODE_PATH=<dir with playwright> node test/browser-app.mjs http://127.0.0.1:6177/ <shots dir>
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:6177/').replace(/\/?$/, '/');
const OUT = process.argv[3] || 'shots';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0;
const check = (ok, what) => { if (ok) { pass++; console.log('  ok', what); } else { fail++; console.log('  FAIL', what); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const FAKE_PAD = `
  (() => {
    const pad = { id: 'Test pad (STANDARD GAMEPAD Vendor: 045e Product: 028e)', index: 0, connected: true, mapping: 'standard', timestamp: 1,
      axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })) };
    window.__pad = pad;
    window.__press = (i, on = true) => { pad.buttons[i] = { pressed: on, touched: on, value: on ? 1 : 0 }; pad.timestamp++; };
    window.__axis = (i, v) => { pad.axes[i] = v; pad.timestamp++; };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [pad, null, null, null], configurable: true });
  })();`;

const browser = await chromium.launch();
const errors = [];
async function page(url, { pad = true, width = 1440, height = 860, clear = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  if (pad) await ctx.addInitScript(FAKE_PAD);
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`${url}: ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error') errors.push(`${url}: ${m.text()}`); });
  await p.goto(url);
  await p.waitForFunction(() => window.controlsApp?.controls && /ready/.test(document.querySelector('#status').textContent), null, { timeout: 15000 });
  if (clear) { await p.evaluate(async () => { const c = window.controlsApp.controls; c.store.import({ format: 'avioweave-controls', version: 1, kind: 'all', devices: {}, overrides: {}, cockpits: {}, settings: {} }, { mode: 'replace' }); await c.store.save(); }); }
  return p;
}
const value = (p, id) => p.evaluate((a) => window.controlsApp.controls.value(a), id);
const chips = (p, id) => p.$$eval(`tr[data-action="${id}"] .chip`, (els) => els.map((e) => e.textContent.replace(/[\u270E\u00D7]/g, '').trim()));
const shot = async (p, name, sel) => { const path = join(OUT, name); if (sel) await (await p.$(sel)).screenshot({ path }); else await p.screenshot({ path }); console.log('  shot', path); };
const pollFrames = (p, n = 3) => p.waitForTimeout(n * 40);

// ------------------------------------------------------------------------------------------- 1. keyboard + pad
console.log('1. defaults with keyboard and a game controller');
let p = await page(BASE, { clear: true });
await p.evaluate(() => window.__press(0, true)); await pollFrames(p); await p.evaluate(() => window.__press(0, false));
await p.waitForFunction(() => window.controlsApp.controls.hub.list().some((d) => d.class === 'gamepad'));
check(true, 'the fake pad shows up as a standard game controller');
await p.selectOption('#vehicle', 'aircraft/fixed-wing/light-single');
await p.waitForSelector('tr[data-action="flight.pitch"]');
check((await chips(p, 'flight.pitch')).some((t) => /Keyboard:\s*W \(-1\)/.test(t)), 'pitch: W pushes the nose down by default');
check((await chips(p, 'flight.pitch')).some((t) => /Test pad:\s*axis 1/.test(t)), 'pitch: left stick Y by default');
const firstCaption = await p.$eval('table.bind caption', (e) => e.textContent);
check(/Flight/.test(firstCaption), `vehicle domains come first (${firstCaption.slice(0, 20)})`);
await p.click('body', { position: { x: 700, y: 20 } });
await p.keyboard.down('KeyS'); await pollFrames(p);
check((await value(p, 'flight.pitch')) === 1, 'holding S pulls the nose up');
await p.keyboard.up('KeyS');
await p.evaluate(() => window.__axis(1, 0.5)); await pollFrames(p);
check(Math.abs((await value(p, 'flight.pitch')) - 0.5) < 0.12, 'pad stick drives pitch too');
await p.evaluate(() => window.__axis(1, 0));
await shot(p, 'controls-bindings-light-single.png');

// ------------------------------------------------------------------------------------------- 2. bind by pressing
console.log('2. bind by pressing a key, a pad button pair and a pad axis');
await p.click('[data-bind="camera.look-behind"]');
await p.waitForSelector('#captureBanner:not([hidden])');
await shot(p, 'controls-capture.png');
await p.keyboard.press('KeyV');
await p.waitForSelector('#captureBanner', { state: 'hidden' });
check((await chips(p, 'camera.look-behind')).some((t) => /Keyboard:\s*V$/.test(t)), 'V bound to look behind');
await p.keyboard.down('KeyV'); await pollFrames(p);
check((await value(p, 'camera.look-behind')) === true, 'and V works at once');
await p.keyboard.up('KeyV');
await p.click('[data-bind="flight.gear"]');
await p.waitForSelector('#captureBanner:not([hidden])');
await p.evaluate(() => window.__press(4, true)); await pollFrames(p); await p.evaluate(() => window.__press(4, false));
await p.waitForFunction(() => /now the one for/.test(document.querySelector('#captureBanner').textContent));
await pollFrames(p, 6);
await p.evaluate(() => window.__press(5, true)); await pollFrames(p); await p.evaluate(() => window.__press(5, false));
await p.waitForSelector('#captureBanner', { state: 'hidden' });
const gearChips = await chips(p, 'flight.gear');
check(gearChips.some((t) => /button 4 \(next\)/.test(t)) && gearChips.some((t) => /button 5 \(prev\)/.test(t)), `gear: pad buttons 4/5 as next/prev (${gearChips.join(' | ')})`);
check(await p.evaluate(() => !!window.controlsApp.controls.conflicts().find((c) => c.actions.includes('flight.gear'))), 'conflict found: LB/RB already yaw the rudder');
const nConf = Number(await p.textContent('#conflictCount'));
check(nConf >= 1, `conflict count shows ${nConf}`);
await p.click('[data-tab="conflicts"]');
await p.waitForSelector('.issue');
check(/bound to both Yaw \(rudder\) and Landing gear|bound to both Landing gear and Yaw/.test(await p.textContent('#conflictList')), 'conflict explained in plain words');
await shot(p, 'controls-conflicts.png');
await p.click('.issue button');
await p.waitForSelector('tr[data-action="flight.yaw"], tr[data-action="flight.gear"]');
// fix it: remove the gear bindings from the pad again
for (let i = 0; i < 2; i++) {
  const btn = await p.$('tr[data-action="flight.gear"] .chip button[title="Remove"]');
  if (btn) { await btn.click(); await sleep(100); }
}
check(Number(await p.textContent('#conflictCount')) === 0, 'conflicts gone after removing them');
await p.click('[data-bind="flight.trim-pitch"]');
await p.waitForSelector('#captureBanner:not([hidden])');
await p.evaluate(() => window.__axis(3, -0.9)); await pollFrames(p, 4);
await p.waitForSelector('#captureBanner', { state: 'hidden' });
await p.evaluate(() => window.__axis(3, 0));
const trimChips = await chips(p, 'flight.trim-pitch');
check(trimChips.some((t) => /axis 3 \(inverted\)/.test(t)), `pad axis moved the minus way binds inverted (${trimChips.join(' | ')})`);

// ------------------------------------------------------------------------------------------- 3. export / reset / import
console.log('3. export everything, reset, import it back');
await p.click('[data-tab="files"]');
await p.click('#exportCopy');
await p.waitForFunction(() => window.controlsApp.lastExport);
const exported = JSON.parse(await p.evaluate(() => window.controlsApp.lastExport));
check(exported.format === 'avioweave-controls' && exported.version === 1 && exported.kind === 'all', 'export is a versioned controls file');
check(!!exported.overrides['aircraft/fixed-wing/light-single'].keyboard['camera.look-behind'], 'it holds the new binding');
await shot(p, 'controls-files.png');
const resetBtn = (await p.$$('button')).length && await p.$('text=Reset everything');
await resetBtn.click(); await resetBtn.click();
await p.waitForFunction(() => !Object.keys(window.controlsApp.controls.store.profile.overrides).length);
check(true, 'reset everything (inline two-click confirm)');
await p.fill('#importText', JSON.stringify(exported));
await p.waitForSelector('#importApply');
check(/binding/.test(await p.textContent('#importPreview')), 'import preview says what will change');
await p.click('#importApply');
await p.waitForFunction(() => Object.keys(window.controlsApp.controls.store.profile.overrides).length > 0);
await p.click('#exportCopy');
await sleep(200);
const again = JSON.parse(await p.evaluate(() => window.controlsApp.lastExport));
delete again.exported; const before = { ...exported }; delete before.exported;
before.settings = again.settings;   // the vehicle setting is part of "all" and may move with the picker
check(JSON.stringify(again) === JSON.stringify(before), 're-imported profile exports identically');
// one vehicle type export, share link
await p.check('input[name=exportKind][value=vehicle]');
await p.click('#exportShare');
await p.waitForFunction(() => window.controlsApp.lastShare);
const share = await p.evaluate(() => window.controlsApp.lastShare);
check(/#preset=z/.test(share), 'share link made');

// ------------------------------------------------------------------------------------------- 4. vehicle types
console.log('4. switch vehicle types and see the bindings change');
await p.click('[data-tab="bindings"]');
await p.selectOption('#vehicle', 'ground/car');
await p.waitForSelector('tr[data-action="ground.steer"]');
check(!(await p.$('tr[data-action="flight.pitch"]')), 'car: no flight rows');
check((await chips(p, 'ground.accelerate')).some((t) => /Keyboard:\s*W/.test(t)), 'car: W is the accelerator');
check((await chips(p, 'ground.accelerate')).some((t) => /Test pad:\s*button 7/.test(t)), 'car: right trigger is the accelerator');
await p.click('body', { position: { x: 700, y: 20 } });
await p.keyboard.down('KeyW'); await pollFrames(p);
check((await value(p, 'ground.accelerate')) === 1, 'car: W accelerates');
await p.keyboard.up('KeyW');
await shot(p, 'controls-bindings-car.png');
await p.selectOption('#vehicle', 'rail/locomotive/diesel');
await p.waitForSelector('tr[data-action="rail.throttle"]');
check((await chips(p, 'rail.throttle')).some((t) => /W \(next\)/.test(t)), 'diesel: W = one notch up');
await p.keyboard.press('KeyW'); await pollFrames(p);
check((await value(p, 'rail.throttle')) === 1, 'diesel: W moved to notch 1');
await p.keyboard.press('KeyX'); await pollFrames(p);
check((await value(p, 'rail.reverser')) === 'reverse', 'diesel: X flips the reverser');
await shot(p, 'controls-bindings-diesel.png');
await p.selectOption('#vehicle', 'space/spaceship');
await p.waitForSelector('tr[data-action="space.translate-x"]');
check((await chips(p, 'space.translate-x')).some((t) => /Test pad:\s*axis 2/.test(t)), 'spaceship: right stick translates');
await p.selectOption('#vehicle', 'aircraft/fixed-wing/light-single');
await p.waitForSelector('tr[data-action="camera.look-behind"]');
check((await chips(p, 'camera.look-behind')).some((t) => /Keyboard:\s*V/.test(t)), 'back to the light single: my binding is still there');
// save for a parent level: all aircraft
await p.selectOption('#level', 'aircraft');
await p.click('[data-bind="ui.pause"]');
await p.waitForSelector('#captureBanner:not([hidden])');
await p.keyboard.press('KeyU');
await p.waitForSelector('#captureBanner', { state: 'hidden' });
await p.selectOption('#vehicle', 'aircraft/rotorcraft/helicopter');
await p.waitForSelector('tr[data-action="ui.pause"]');
check((await chips(p, 'ui.pause')).some((t) => /Keyboard:\s*U/.test(t)), 'a binding saved for "All: Aircraft" reaches the helicopter');
await p.selectOption('#vehicle', 'ground/car');
await p.waitForSelector('tr[data-action="ui.pause"]');
check(!(await chips(p, 'ui.pause')).some((t) => /Keyboard:\s*U/.test(t)), '... but not the car');
await p.context().close();

// ------------------------------------------------------------------------------------------- 5. share link
console.log('5. share link opens a preview');
p = await page(share, { clear: false });
await p.waitForSelector('#importApply');
check(/Vehicle type: Light single/.test(await p.textContent('#importPreview')), 'share link preview names the vehicle type');
await p.context().close();

// ------------------------------------------------------------------------------------------- 6. library mocks
console.log('6. USB families through their libraries\' pretend devices (?mock=1)');
p = await page(BASE + '?mock=1', { pad: false, clear: true });
check(await p.isVisible('#mockBanner'), 'pretend-device banner shown');
const families = ['yoke', 'rudder-pedals', 'throttle-quadrant', 'hotas', 'hotas', 'power-levers', 'multi-panel', 'radio-panel', 'switch-panel', 'knob', 'instrument-panel'];
for (const f of families) {
  await p.click('#addDevice');
  await p.click(`#addMenu [data-family="${f}"]`);
  await sleep(150);
}
await sleep(500);
const classes = await p.evaluate(() => window.controlsApp.controls.hub.list().map((d) => d.class));
for (const cls of ['yoke', 'rudder-pedals', 'throttle-quadrant', 'hotas-stick', 'hotas-throttle', 'power-levers', 'multi-panel', 'radio-panel', 'switch-panel', 'knob', 'instrument-panel']) check(classes.includes(cls), `${cls} connected via its library mock`);
await p.selectOption('#vehicle', 'aircraft/fixed-wing/light-single');
await p.evaluate(() => { const m = window.controlsApp.mocks; m.yoke.yokes[0].roll(-1); m.yoke.yokes[0].setSwitch('BAT', true); m.quadrant.quadrants[0].setLever(1, 0.7); m.pedals.devices[0].set({ rudder: 0.6 }); });
await pollFrames(p, 5);
check((await value(p, 'flight.roll')) === -1, 'yoke rolls');
check(Math.abs((await value(p, 'flight.throttle')) - 0.7) < 0.02, 'quadrant lever 1 = throttle');
check((await value(p, 'electrical.battery')) === true, 'yoke BAT switch = battery');
check((await value(p, 'flight.yaw')) > 0.3, 'pedals = rudder');
check((await chips(p, 'flight.mixture')).some((t) => /Throttle quadrant 1:\s*axis lever-3/.test(t)), 'mixture on quadrant lever 3 by default');
await shot(p, 'controls-mock-devices.png');
await p.click('[data-tab="monitor"]');
await sleep(300);
await shot(p, 'controls-live.png');
// calibration wizard on the yoke
await p.click('.device[data-id="yoke/294b:1900/1"] button:has-text("Calibrate")');
await p.waitForSelector('#calDialog[open]');
await p.click('#calStart');
await p.evaluate(() => window.controlsApp.mocks.yoke.yokes[0].roll(0));
await p.waitForFunction(() => /one end/.test(document.querySelector('#calStep').textContent), null, { timeout: 5000 });
await p.evaluate(() => window.controlsApp.mocks.yoke.yokes[0].roll(-0.95));
await p.waitForFunction(() => /other end/.test(document.querySelector('#calStep').textContent), null, { timeout: 5000 });
await p.evaluate(() => window.controlsApp.mocks.yoke.yokes[0].roll(0.9));
await p.waitForFunction(() => /Done/.test(document.querySelector('#calStep').textContent), null, { timeout: 5000 });
check(true, 'calibration wizard walks rest -> end -> end by itself');
await shot(p, 'controls-calibrate.png', '#calDialog');
await p.click('#calSave');
const cal = await p.evaluate(() => window.controlsApp.controls.store.calibrationOf('yoke/294b:1900/1')['axis:roll']);
check(cal && cal.max < 0.95 && cal.min > -1, `calibration saved (${JSON.stringify(cal)})`);
// cockpit config: import the designer's example
await p.click('[data-tab="cockpit"]');
const example = join(ROOT, 'docs/examples/light-single.cockpit.json');
if (existsSync(example)) {
  await p.setInputFiles('#cockpitFile', example);
  await p.waitForSelector('#cockpitRows');
  const rowsText = await p.textContent('#cockpitRows');
  check(/Battery master/.test(rowsText) && /Yoke 1: switch BAT/.test(rowsText), 'cockpit rows show on-screen MASTER -> Battery master -> Yoke BAT switch');
  check(await p.evaluate(() => !!window.controlsApp.controls.cockpit()), 'cockpit config stored for the vehicle');
  const cam = await p.evaluate(() => window.controlsApp.controls.cockpitCamera(0.016));
  check(cam && cam.fov > 20 && typeof cam.pitch === 'number', `cockpit camera from the config (${JSON.stringify(cam)})`);
} else {
  await p.click('#cockpitStart');
  check(await p.evaluate(() => !!window.controlsApp.controls.cockpit()), 'starting cockpit config made');
}
await shot(p, 'controls-cockpit.png');
// outputs back to devices
await p.evaluate(() => window.controlsApp.controls.setOutputs({ 'gear.lights': { left: 'green', nose: 'green', right: 'green' }, 'autopilot.display': { top: 3500, bottom: -500 } }));
await sleep(500);
check(await p.evaluate(() => window.controlsApp.mocks.multi.panels[0].reports.length > 0), 'multi panel display written through its library');
await p.context().close();

// ------------------------------------------------------------------------------------------- 7. small screens
console.log('7. phone width');
p = await page(BASE, { width: 390, height: 800 });
const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check(overflow <= 1, `no sideways scrolling at 390 px (${overflow})`);
await shot(p, 'controls-phone.png');
await p.context().close();

await browser.close();
check(errors.length === 0, `no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
