// ?mock=1: pretend devices from each AvioWeave library's own mocks (nothing touches real hardware), plus a
// pretend standard game controller. window.controlsApp.mocks lets tests (and curious people) move them.
export async function createMocks() {
  const V = (n) => import(`../vendor/avioweave-${n}/src/index.js`);
  const [y, p, ho, q, l, k, mp, rp, sp, ip] = await Promise.all(['yoke', 'rudder-pedals', 'hotas', 'throttle-quadrant', 'power-levers',
    'knob', 'multi-panel', 'radio-panel', 'switch-panel', 'instrument-panel'].map(V));
  const m = {
    yoke: y.createMockYokes(2), pedals: p.createMockPedals(1), hotas: ho.createMockHotas(), quadrant: q.createMockQuadrants(1),
    levers: l.createMockLevers(1), knob: k.createMockKnobster({ replyDelayMs: 5 }), multi: mp.createMockMultiPanels(1),
    radio: rp.createMockRadioPanels(1), switches: sp.createMockSwitchPanels(1), instrument: ip.createMockPanels(1),
  };
  const pad = { id: 'Pretend game controller (STANDARD GAMEPAD Vendor: 045e Product: 028e)', index: 0, connected: true, mapping: 'standard',
    timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
  m.gamepad = {
    pad,
    getGamepads: () => [pad, null, null, null],
    axis(i, v) { pad.axes[i] = v; pad.timestamp++; },
    press(i, v = 1) { pad.buttons[i] = { pressed: v >= 0.5, value: v }; pad.timestamp++; },
    release(i) { pad.buttons[i] = { pressed: false, value: 0 }; pad.timestamp++; },
  };
  const env = {
    yoke: { hid: m.yoke.hid, gamepads: m.yoke.gamepads }, 'rudder-pedals': { hid: m.pedals.hid, gamepads: m.pedals.gamepads },
    hotas: { hid: m.hotas.hid, gamepads: m.hotas.gamepads, settleMs: 0 }, 'throttle-quadrant': { hid: m.quadrant.hid, gamepads: m.quadrant.gamepads },
    'power-levers': { hid: m.levers.hid, gamepads: m.levers.gamepads }, knob: { usb: m.knob.usb }, 'multi-panel': { hid: m.multi.hid },
    'radio-panel': { hid: m.radio.hid }, 'switch-panel': { hid: m.switches.hid }, 'instrument-panel': { usb: m.instrument.usb, hid: m.instrument.hid },
  };
  return { mocks: m, env };
}
