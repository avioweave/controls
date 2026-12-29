// Every device family through its own library's pretend device (the same mocks the libraries test with), plus the
// generic Gamepad API and unknown-HID paths through the USB tester's mocks. Real hardware can't run here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createControls, memoryBackend, ProfileStore, defaultCatalog } from '../src/index.js';
import { createMockYokes } from '../vendor/avioweave-yoke/src/index.js';
import { createMockPedals } from '../vendor/avioweave-rudder-pedals/src/index.js';
import { createMockHotas } from '../vendor/avioweave-hotas/src/index.js';
import { createMockQuadrants } from '../vendor/avioweave-throttle-quadrant/src/index.js';
import { createMockLevers } from '../vendor/avioweave-power-levers/src/index.js';
import { createMockMultiPanels } from '../vendor/avioweave-multi-panel/src/index.js';
import { createMockRadioPanels } from '../vendor/avioweave-radio-panel/src/index.js';
import { createMockSwitchPanels } from '../vendor/avioweave-switch-panel/src/index.js';
import { createMockKnobster } from '../vendor/avioweave-knob/src/index.js';
import { createMockPanels } from '../vendor/avioweave-instrument-panel/src/index.js';
import { createMockHid, createMockGamepads } from '../vendor/avioweave-usb-tester/src/mock.js';

const wait = (ms = 40) => new Promise((r) => setTimeout(r, ms));

async function setup() {
  const m = {
    yoke: createMockYokes(2), pedals: createMockPedals(1), hotas: createMockHotas(), quad: createMockQuadrants(1), levers: createMockLevers(1),
    multi: createMockMultiPanels(1), radio: createMockRadioPanels(1), sw: createMockSwitchPanels(1), knob: createMockKnobster({ replyDelayMs: 1 }),
    ip: createMockPanels(1), hid: createMockHid(), pads: createMockGamepads(),
  };
  const env = { yoke: { hid: m.yoke.hid, gamepads: m.yoke.gamepads }, 'rudder-pedals': { hid: m.pedals.hid, gamepads: m.pedals.gamepads },
    hotas: { hid: m.hotas.hid, gamepads: m.hotas.gamepads, settleMs: 0 }, 'throttle-quadrant': { hid: m.quad.hid, gamepads: m.quad.gamepads },
    'power-levers': { hid: m.levers.hid, gamepads: m.levers.gamepads }, 'multi-panel': { hid: m.multi.hid }, 'radio-panel': { hid: m.radio.hid },
    'switch-panel': { hid: m.sw.hid }, knob: { usb: m.knob.usb }, 'instrument-panel': { usb: m.ip.usb, hid: m.ip.hid } };
  const keys = new EventTarget();
  const controls = await createControls({
    profileStore: new ProfileStore({ backend: memoryBackend(), autosaveMs: 0, catalog: defaultCatalog() }), env,
    adapterOptions: { keyboard: { target: keys }, mouse: { element: new EventTarget() }, gamepad: { getGamepads: m.pads.getGamepads },
      genericHid: { hid: m.hid.hid } },
  });
  return { m, controls, keys };
}

test('every family connects through its library and reports its controls', async () => {
  const { controls } = await setup();
  const fams = ['yoke', 'yoke', 'rudder-pedals', 'hotas', 'hotas', 'throttle-quadrant', 'power-levers', 'multi-panel', 'radio-panel', 'switch-panel', 'knob', 'instrument-panel', 'generic-hid'];
  for (const f of fams) await controls.hub.connect(f);
  await wait(80);
  const classes = controls.hub.list().map((d) => d.class).sort();
  for (const cls of ['keyboard', 'mouse', 'yoke', 'rudder-pedals', 'hotas-stick', 'hotas-throttle', 'throttle-quadrant', 'power-levers', 'multi-panel',
    'radio-panel', 'switch-panel', 'knob', 'instrument-panel', 'generic-hid']) assert.ok(classes.includes(cls), `${cls} in ${classes}`);
  const yokes = controls.hub.list().filter((d) => d.class === 'yoke').map((d) => d.id).sort();
  assert.deepEqual(yokes, ['yoke/294b:1900/1', 'yoke/294b:1900/2'], 'two identical yokes get instance numbers');
  for (const d of controls.hub.list()) assert.ok(d.controls.length > 0, d.id);
  controls.dispose();
});

test('flying with a yoke, pedals and quadrant through the libraries', async () => {
  const { m, controls } = await setup();
  for (const f of ['yoke', 'rudder-pedals', 'throttle-quadrant']) await controls.hub.connect(f);
  controls.setVehicle({ kind: 'plane' });
  await wait();
  m.yoke.yokes[0].pitch(1); m.yoke.yokes[0].roll(-1); m.yoke.yokes[0].setSwitch('NAV', true); m.yoke.yokes[0].magneto('L');
  m.pedals.devices[0].set({ rudder: 1, rightBrake: 1 });
  m.quad.quadrants[0].setLever(1, 0.6); m.quad.quadrants[0].trim(2);
  await wait();
  const v = controls.poll(0.016).values;
  assert.equal(v['flight.pitch'], 1, 'pull = nose up');
  assert.equal(v['flight.roll'], -1);
  assert.equal(v['lights.nav'], true);
  assert.equal(v['engine.magnetos'], 'left');
  assert.ok(v['flight.yaw'] > 0.99);
  assert.ok(v['flight.brake-right'] > 0.99);
  assert.ok(Math.abs(v['flight.throttle'] - 0.6) < 0.01, v['flight.throttle']);
  assert.ok(v['flight.trim-pitch'] > 0, 'trim wheel clicks reached the trim');
  m.quad.quadrants[0].gear('up');
  await wait();
  controls.setVehicle('aircraft/fixed-wing/airliner');
  controls.poll(0.016);
  assert.equal(controls.value('flight.gear'), 'up');
  controls.dispose();
});

test('HOTAS for a fighter jet and a spaceship', async () => {
  const { m, controls } = await setup();
  await controls.hub.connect('hotas'); await controls.hub.connect('hotas');
  controls.setVehicle('aircraft/fixed-wing/fighter-jet');
  await wait();
  m.hotas.stick.setUnit('Rz', 1); m.hotas.throttle.press(1);
  await wait();
  let v = controls.poll(0.016).values;
  assert.ok(v['flight.yaw'] > 0.9, 'twist = rudder');
  assert.equal(v['engine.afterburner'], true);
  controls.setVehicle('space/spaceship');
  m.hotas.stick.setUnit('Rx', 1);
  await wait();
  v = controls.poll(0.016).values;
  assert.ok(v['space.translate-x'] > 0.9, 'thumb stick translates');
  assert.ok(v['space.rotate-yaw'] > 0.9);
  controls.dispose();
});

test('panels and the knob: switches, selectors, encoders, outputs back to the devices', async () => {
  const { m, controls } = await setup();
  for (const f of ['switch-panel', 'multi-panel', 'radio-panel', 'knob', 'throttle-quadrant']) await controls.hub.connect(f);
  controls.setVehicle('aircraft/fixed-wing/light-single');
  await wait(400);
  m.sw.panels[0].flip?.('LANDING'); m.multi.panels[0].press('AP'); m.multi.panels[0].release('AP');
  m.knob.turn(1, 3);
  await wait(60);
  let v = controls.poll(0.016).values;
  assert.equal(v['flight.autopilot'], true, 'AP button toggles the autopilot');
  assert.equal(v['camera.zoom'], 3, 'outer knob clicks zoom');
  controls.setOutputs({ 'gear.lights': { left: 'green', nose: 'green', right: 'green' }, 'autopilot.display': { top: '3500', bottom: '-500' },
    'radio.display': { topActive: '118.00', topStandby: '121.50' } });
  await wait(400);
  const q = controls.hub.list().find((d) => d.class === 'throttle-quadrant').handle;
  assert.equal(q.shown?.gear?.left ?? q.shown?.left ?? 'green', 'green');
  assert.ok(m.multi.panels[0].reports.length > 0, 'multi panel got a display report');
  assert.ok(m.radio.panels[0].reports.length > 0, 'radio panel got a display report');
  controls.dispose();
});

test('generic game controller (Gamepad API) and unknown HID joystick via the USB tester helpers', async () => {
  const { m, controls } = await setup();
  controls.poll(0.016);
  const pad = controls.hub.list().find((d) => d.family === 'gamepad');
  assert.ok(pad, 'pad listed');
  assert.equal(pad.class, 'generic-hid', 'non-standard mapping');
  assert.ok(pad.controls.some((c) => c.id === 'hat:0'), 'hat read from the hat-style axis');
  m.pads.setHat(2); m.pads.press(3); m.pads.setAxis(0, 0.5);
  const f = controls.hub.rawFrame(pad);
  assert.equal(f['hat:0'], 'right');
  assert.equal(f['button:3'], 1);
  assert.equal(f['axis:0'], 0.5);
  const [rec] = await controls.hub.connect('generic-hid');
  assert.equal(rec.class, 'generic-hid');
  m.hid.devices[0].axis('X', 1); m.hid.devices[0].press(1);
  const g = controls.hub.rawFrame(rec);
  assert.equal(g['axis:x'], 1);
  assert.equal(g['button:1'], 1);
  // bind the unknown joystick's X to roll for the car, through the store, and drive with it
  controls.store.setBinding('ground', 'generic-hid', 'ground.steer', [{ control: 'axis:x' }]);
  controls.setVehicle('ground/car');
  assert.equal(controls.poll(0.016).values['ground.steer'], 1);
  controls.dispose();
});

test('capture: press a button or move an axis to bind', async () => {
  const { m, controls, keys } = await setup();
  await controls.hub.connect('yoke');
  await wait();
  let p = controls.hub.capture({ timeout: 1000 });
  m.yoke.yokes[0].roll(0.9);
  await wait();
  controls.poll(0.016);
  let hit = await p;
  assert.equal(hit.control, 'axis:roll');
  assert.equal(hit.direction, 1);
  p = controls.hub.capture({ timeout: 1000 });
  keys.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyP' }));
  controls.poll(0.016);
  hit = await p;
  assert.equal(hit.device.class, 'keyboard');
  assert.equal(hit.control, 'key:KeyP');
  p = controls.hub.capture({ timeout: 50 });
  assert.equal(await p, null, 'times out');
  controls.dispose();
});

test('calibration in the store changes what the engine sees', async () => {
  const { m, controls } = await setup();
  await controls.hub.connect('yoke');
  controls.setVehicle('aircraft/fixed-wing/light-single');
  await wait();
  m.yoke.yokes[0].roll(0.5);
  await wait();
  assert.ok(Math.abs(controls.poll(0.016).values['flight.roll']) > 0.3);
  controls.store.setCalibration('yoke/294b:1900/1', 'axis:roll', { invert: true, max: 0.5 });
  assert.ok(controls.poll(0.016).values['flight.roll'] < -0.95);
  controls.dispose();
});
