// Calibration wizard: pick an axis, let go, move to each end (it moves on by itself after a short hold), then tune
// dead zone, curve and saturation while watching the live value. Saves into the store per device and control.
import { calibrationFromSamples, applyCalibration, curvePoints } from '../src/index.js';
import { h, $, fill, status, fmt } from './ui.js';

const HOLD_MS = 600, REST_MS = 1000;

export function openCalibration(app, device) {
  const c = app.controls;
  const dlg = $('#calDialog');
  const axes = device.controls.filter((k) => k.kind === 'axis');
  let axis = axes[0];
  let cal = { ...(c.store.calibrationOf(device.id)[axis.id] || {}) };
  let wiz = null;   // { step, samples, since, rest, low, high, jitter }

  const raw = () => {
    const f = (c.frames || []).find((x) => x.device.id === device.id);
    return f ? f.raw[axis.id] ?? 0 : 0;
  };
  const close = () => { app.calTick = null; dlg.close(); };

  const render = () => {
    const pick = h('select#calAxis', { 'aria-label': 'Axis' }, axes.map((k) => h('option', { value: k.id }, k.label || k.id)));
    pick.value = axis.id;
    pick.addEventListener('change', () => { axis = axes.find((k) => k.id === pick.value); cal = { ...(c.store.calibrationOf(device.id)[axis.id] || {}) }; wiz = null; render(); });
    const slider = (label, key, min, max, step, def) => {
      const out = h('b', fmt(cal[key] ?? def));
      const r = h('input', { type: 'range', min, max, step, value: cal[key] ?? def, 'aria-label': label });
      r.addEventListener('input', () => { cal[key] = Number(r.value); out.textContent = fmt(cal[key]); drawCurve(); });
      return h('label', label, r, out);
    };
    const inv = h('input', { type: 'checkbox', checked: !!cal.invert });
    inv.addEventListener('change', () => { cal.invert = inv.checked; drawCurve(); });
    fill(dlg,
      h('div.cal-head', h('h3', `Calibrate: ${device.name}`), pick, h('button.small', { type: 'button', onclick: close, 'aria-label': 'Close' }, '\u00D7')),
      h('div.cal-body',
        h('div',
          h('div.cal-step#calStep', wiz ? '' : 'Press Start, then follow the steps. Each step moves on by itself once the control is held still.'),
          h('div.muted.small', 'Raw (from the device library)'), h('div.cal-live#calRaw', h('b'), h('i')),
          h('div.muted.small', 'After calibration'), h('div.cal-live#calOut', h('i')),
          h('div.row', h('button.primary#calStart', { type: 'button', onclick: start }, wiz ? 'Start again' : 'Start'),
            h('button', { type: 'button', onclick: () => { cal = {}; wiz = null; render(); } }, 'Clear'))),
        h('div',
          h('canvas#calCurve', { width: 240, height: 140, style: { width: '240px', height: '140px', background: '#0b0f14', border: '1px solid #30363d', borderRadius: '6px' } }),
          slider('Dead zone', 'deadzone', 0, 0.3, 0.01, 0), slider('Curve', 'curve', -0.9, 0.9, 0.05, 0), slider('Saturation', 'saturation', 0.5, 1, 0.01, 1),
          h('label', 'Invert', inv))),
      h('div.cal-foot', h('button', { type: 'button', onclick: close }, 'Cancel'),
        h('button.primary#calSave', { type: 'button', onclick: save }, 'Save')));
    drawCurve();
  };

  const drawCurve = () => {
    const cv = $('#calCurve');
    if (!cv) return;
    const g = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = '#30363d'; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke();
    const unit = axis.range === 'unit';
    const pts = curvePoints(cal, axis.range || 'centered', 61);
    g.strokeStyle = '#00f7fd'; g.lineWidth = 2; g.beginPath();
    pts.forEach(([x, y], i) => {
      const px = unit ? x * W : ((x + 1) / 2) * W;
      const py = unit ? H - y * H : H - ((y + 1) / 2) * H;
      if (i) g.lineTo(px, py); else g.moveTo(px, py);
    });
    g.stroke();
  };

  const setStep = (t) => { const el = $('#calStep'); if (el) el.textContent = t; };
  function start() {
    wiz = axis.range === 'unit' ? { step: 'low', since: null, samples: [] } : { step: 'rest', since: null, samples: [] };
    setStep(axis.range === 'unit' ? 'Move it to its low end (idle, released) and hold it there.' : 'Let go of the control and keep it still.');
    $('#calStart').textContent = 'Start again';
  }
  function save() {
    const clean = Object.fromEntries(Object.entries(cal).filter(([, v]) => v !== undefined && v !== null && !(typeof v === 'number' && Number.isNaN(v))));
    c.store.setCalibration(device.id, axis.id, Object.keys(clean).length ? clean : null);
    status(`${device.name}: ${axis.label || axis.id} calibration saved.`, 'ok');
    close();
  }

  app.calTick = (t) => {
    const v = raw();
    const rawEl = $('#calRaw i'), outEl = $('#calOut i');
    const pos = (x) => `${(axis.range === 'unit' ? Math.max(0, Math.min(1, x)) : (Math.max(-1, Math.min(1, x)) + 1) / 2) * 100}%`;
    if (rawEl) rawEl.style.left = pos(v);
    if (outEl) outEl.style.left = pos(applyCalibration(v, cal, axis.range || 'centered'));
    if (wiz?.low !== undefined && wiz?.high !== undefined) { const b = $('#calRaw b'); if (b) { b.style.left = pos(Math.min(wiz.low, wiz.high)); b.style.width = `calc(${pos(Math.max(wiz.low, wiz.high))} - ${pos(Math.min(wiz.low, wiz.high))})`; } }
    if (!wiz || wiz.step === 'done') return;
    // steady = moved less than 1.5 % of the range over the hold
    wiz.samples.push([t, v]);
    const hold = wiz.step === 'rest' ? REST_MS : HOLD_MS;
    wiz.samples = wiz.samples.filter(([ts]) => t - ts <= hold);
    const vals = wiz.samples.map(([, x]) => x);
    const spread = Math.max(...vals) - Math.min(...vals);
    const steady = wiz.samples.length > 3 && t - wiz.samples[0][0] >= hold * 0.9 && spread < (axis.range === 'unit' ? 0.015 : 0.03);
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    if (!steady) return;
    if (wiz.step === 'rest') { wiz.rest = mean; wiz.jitter = spread / 2; wiz.step = 'a'; wiz.samples = []; setStep('Now move it all the way to one end and hold it.'); }
    else if (wiz.step === 'a' && Math.abs(mean - wiz.rest) > 0.4) { wiz.a = mean; wiz.step = 'b'; wiz.samples = []; setStep('And all the way to the other end. Hold it.'); }
    else if (wiz.step === 'b' && Math.abs(mean - wiz.rest) > 0.4 && Math.sign(mean - wiz.rest) !== Math.sign(wiz.a - wiz.rest)) {
      const lowFirst = wiz.a < mean;
      wiz.low = lowFirst ? wiz.a : mean; wiz.high = lowFirst ? mean : wiz.a;
      finish(calibrationFromSamples({ rest: wiz.rest, low: wiz.low, high: wiz.high, jitter: wiz.jitter }));
    }
    else if (wiz.step === 'low') { wiz.low = mean; wiz.jitter = spread / 2; wiz.step = 'high'; wiz.samples = []; setStep('Now move it to its high end (full) and hold it.'); }
    else if (wiz.step === 'high' && Math.abs(mean - wiz.low) > 0.4) { wiz.high = mean; finish(calibrationFromSamples({ low: wiz.low, high: wiz.high, jitter: wiz.jitter }, 'unit')); }
  };
  function finish(result) {
    const { invert, ...measured } = result;      // the wizard can't tell which end is "+": keep the user's invert
    cal = { ...cal, ...measured };
    wiz.step = 'done';
    render();
    setStep(`Done: ${Object.entries(result).map(([k, v]) => `${k} ${fmt(v)}`).join(', ')}. Tune below, then Save.`);
  }

  render();
  dlg.showModal();
  dlg.addEventListener('close', () => { app.calTick = null; }, { once: true });
}
