// AvioWeave Controls app: wiring, devices, bindings table, conflicts, live monitor.
import { createControls, describeInput, inputMode, DEVICE_CLASSES, isDeviceId, VERSION } from '../src/index.js';
import { h, $, $$, fill, status, confirmButton, fmt } from './ui.js';
import { renderFiles, importShareLink } from './files.js';
import { renderCockpit } from './cockpit.js';
import { openCalibration } from './calibrate.js';

const params = new URLSearchParams(location.search);
const app = {
  controls: null, mocks: null, tab: 'bindings', filter: 'all', level: null, find: '', onlyBound: false, perDevice: false,
  capturing: null, editing: null, lastDom: 0,
};
window.controlsApp = app;

const CLASS_NAMES = { keyboard: 'Keyboard', mouse: 'Mouse', gamepad: 'Game controller', yoke: 'Yoke', 'rudder-pedals': 'Rudder pedals',
  'hotas-stick': 'HOTAS stick', 'hotas-throttle': 'HOTAS throttle', 'throttle-quadrant': 'Throttle quadrant', 'power-levers': 'Lever box',
  knob: 'Knob', 'multi-panel': 'Multi panel', 'radio-panel': 'Radio panel', 'switch-panel': 'Switch panel', 'instrument-panel': 'Instrument panel',
  'generic-hid': 'Other controller' };
export const className = (c) => CLASS_NAMES[c] || c;

async function init() {
  let env = null, getGamepads;
  if (params.get('mock') === '1') {
    const { createMocks } = await import('./mock.js');
    const m = await createMocks();
    app.mocks = m.mocks; env = m.env; getGamepads = m.mocks.gamepad.getGamepads;
    $('#mockBanner').hidden = false;
  }
  app.controls = await createControls({
    env,
    adapterOptions: {
      keyboard: { shouldPrevent: (code) => !!app.capturing || ['ArrowUp', 'ArrowDown', 'Space'].includes(code) && document.activeElement === document.body },
      gamepad: getGamepads ? { getGamepads } : {},
      genericHid: env ? { hid: null } : {},
    },
  });
  const c = app.controls;
  c.setVehicle(c.store.setting('vehicle', 'aircraft/fixed-wing/light-single'));
  app.level = c.vehicle;
  if (c.store.loadError) status(`Settings could not be read (${c.store.loadError}); changes are kept for this visit only.`, 'warn');
  c.store.addEventListener('saved', () => { $('#saved').textContent = `Saved ${new Date().toLocaleTimeString()}`; });
  c.store.addEventListener('change', (e) => { if (e.detail.reason !== 'load') $('#saved').textContent = 'Saving...'; });
  c.hub.addEventListener('connect', () => { renderDevices(); renderAll(); });
  c.hub.addEventListener('disconnect', () => { renderDevices(); renderAll(); });
  c.hub.addEventListener('log', (e) => status(e.detail.message));
  c.store.addEventListener('change', (e) => { if (['import', 'reset-device', 'reset-vehicle', 'cockpit'].includes(e.detail.reason)) renderAll(); });

  setupHeader();
  setupTabs();
  setupFilters();
  renderDevices();
  renderAll();
  status(`AvioWeave Controls ${VERSION} ready. ${c.hub.list().length} devices.`);
  if (location.hash.startsWith('#preset=')) { selectTab('files'); importShareLink(app, location.hash.slice(8)); }
  requestAnimationFrame(loop);
}

// ------------------------------------------------------------------------------------------------ header
function setupHeader() {
  const c = app.controls;
  const sel = $('#vehicle');
  const walk = (node, depth) => [h('option', { value: node.id }, '\u00a0\u00a0'.repeat(depth) + node.name), ...node.children.flatMap((ch) => walk(ch, depth + 1))];
  fill(sel, walk(c.catalog.tree(), 0));
  sel.value = c.vehicle;
  sel.addEventListener('change', () => setVehicle(sel.value));
  const menu = $('#addMenu');
  const add = $('#addDevice');
  const items = [...c.hub.adapters.values()].filter((a) => a.connect);
  fill(menu, items.map((a) => h('button', { type: 'button', role: 'menuitem', dataset: { family: a.family },
    onclick: () => { menu.hidden = true; add.setAttribute('aria-expanded', 'false'); connectFamily(a); } }, a.label)));
  add.addEventListener('click', () => { menu.hidden = !menu.hidden; add.setAttribute('aria-expanded', String(!menu.hidden)); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.addwrap')) { menu.hidden = true; add.setAttribute('aria-expanded', 'false'); } });
}

async function connectFamily(a) {
  status(`${a.label}: pick it in the browser's window...`);
  try {
    const added = await app.controls.hub.connect(a.family);
    status(added.length ? `${added.map((d) => d.name).join(', ')} connected.` : `${a.label}: nothing new was picked.`, added.length ? 'ok' : '');
  } catch (e) {
    status(`${a.label}: ${e.message}`, e.name === 'NotFoundError' ? '' : 'err');
  }
}

export function setVehicle(id) {
  const c = app.controls;
  c.setVehicle(id);
  c.store.setSetting('vehicle', c.vehicle);
  $('#vehicle').value = c.vehicle;
  app.level = c.vehicle;
  app.editing = null;
  renderAll();
  status(`Vehicle: ${c.catalog.type(c.vehicle).name}.`);
}

function setupTabs() {
  for (const b of $$('.tabs button')) b.addEventListener('click', () => selectTab(b.dataset.tab));
}
export function selectTab(tab) {
  app.tab = tab;
  for (const b of $$('.tabs button')) b.setAttribute('aria-selected', String(b.dataset.tab === tab));
  for (const s of $$('.tab')) s.hidden = s.id !== `tab-${tab}`;
  renderTab();
}

function setupFilters() {
  $('#find').addEventListener('input', (e) => { app.find = e.target.value.trim().toLowerCase(); renderBindings(); });
  $('#onlyBound').addEventListener('change', (e) => { app.onlyBound = e.target.checked; renderBindings(); });
  $('#deviceFilter').addEventListener('change', (e) => { app.filter = e.target.value; renderDevices(); renderBindings(); });
  $('#level').addEventListener('change', (e) => { app.level = e.target.value; });
  document.addEventListener('keydown', (e) => { if (e.code === 'Escape' && app.capturing) { e.preventDefault(); app.capturing.cancel(); } });
}

export function renderAll() {
  renderFilters();
  renderTab();
  renderConflictCount();
}

function renderTab() {
  if (app.tab === 'bindings') renderBindings();
  if (app.tab === 'conflicts') renderConflicts();
  if (app.tab === 'monitor') renderMonitor(true);
  if (app.tab === 'cockpit') renderCockpit(app);
  if (app.tab === 'files') renderFiles(app);
}

function renderFilters() {
  const c = app.controls;
  const devs = c.hub.list();
  const connected = new Set(devs.map((d) => d.class));
  const f = $('#deviceFilter');
  fill(f, h('option', { value: 'all' }, 'All connected devices'),
    h('optgroup', { label: 'Connected' }, devs.map((d) => h('option', { value: d.id }, d.name))),
    h('optgroup', { label: 'Not connected (edit the defaults by class)' }, DEVICE_CLASSES.filter((k) => !connected.has(k)).map((k) => h('option', { value: 'class:' + k }, className(k)))));
  if (![...f.options].some((o) => o.value === app.filter)) app.filter = 'all';
  f.value = app.filter;
  const lv = $('#level');
  const chain = c.catalog.chain(c.vehicle).reverse();
  fill(lv, chain.map((id, i) => h('option', { value: id }, i === 0 ? `Only ${c.catalog.type(id).name}` : id === 'base' ? 'Every vehicle' : `All: ${c.catalog.type(id).name}`)));
  lv.value = chain.includes(app.level) ? app.level : c.vehicle;
}

// ------------------------------------------------------------------------------------------------ devices pane
export function renderDevices() {
  const c = app.controls;
  const list = $('#deviceList');
  fill(list, c.hub.list().map((d) => {
    const label = c.store.profile.devices[d.id]?.label;
    const axes = (d.controls || []).filter((k) => k.kind === 'axis');
    const li = h('li.device' + (app.filter === d.id ? '.active' : ''), { dataset: { id: d.id } },
      h('div.name', label || d.name, h('span.cls', className(d.class))),
      h('div.meta', [d.source, d.vendorId ? `${hex(d.vendorId)}:${hex(d.productId)}` : null, d.instance > 1 || d.serial ? `#${d.serial || d.instance}` : null].filter(Boolean).join(' · ')),
      h('div.mini', { dataset: { mini: d.id } }),
      h('div.acts',
        h('button.small', { type: 'button', onclick: () => { app.filter = d.id; renderFilters(); renderDevices(); selectTab('bindings'); } }, 'Bindings'),
        axes.length && d.class !== 'mouse' ? h('button.small', { type: 'button', onclick: () => openCalibration(app, d) }, 'Calibrate') : null,
        d.handle?.identify ? h('button.small', { type: 'button', title: 'Light it up so you can tell identical devices apart', onclick: () => d.handle.identify() }, 'Identify') : null,
        h('button.small', { type: 'button', onclick: () => { app.exportDevice = d.id; selectTab('files'); } }, 'Export'),
        confirmButton('Reset', 'Reset? click again', () => { c.store.resetDevice(d.id); c.store.resetDevice(d.class, { calibration: false }); status(`${d.name}: back to the defaults in every vehicle.`, 'ok'); }, 'small')));
    return li;
  }));
}
const hex = (n) => Number(n).toString(16).padStart(4, '0');

function renderMini() {
  const c = app.controls;
  for (const { device: d, raw } of c.frames || []) {
    const el = document.querySelector(`[data-mini="${CSS.escape(d.id)}"]`);
    if (!el) continue;
    const parts = [];
    let n = 0;
    for (const k of d.controls || []) {
      if (n > 22) break;
      const v = raw[k.id];
      if (k.kind === 'axis') { parts.push(meter(v, k.range, 'bar')); n++; }
      else if ((k.kind === 'button' || k.kind === 'key' || k.kind === 'switch') && (v === true || v >= 0.5)) { parts.push(h('span.dot.on', { title: k.label })); n++; }
      else if (k.kind === 'hat' && v && v !== 'center') { parts.push(h('span.pill', v)); n++; }
    }
    fill(el, parts);
  }
}

function meter(v, range, cls = 'meter') {
  const x = typeof v === 'number' ? v : 0;
  const i = range === 'unit' ? h('i', { style: { left: '0', width: `${Math.max(0, Math.min(1, x)) * 100}%` } })
    : h('i', { style: { left: `${50 + Math.min(0, x) * 50}%`, width: `${Math.abs(x) * 50}%` } });
  return h('span.' + cls, i);
}

// ------------------------------------------------------------------------------------------------ bindings
/** Devices the table shows: connected ones (filtered), or a stand-in for a class that isn't plugged in. */
function shownDevices() {
  const c = app.controls;
  if (app.filter.startsWith('class:')) { const cls = app.filter.slice(6); return [{ id: `${cls}/0000:0000/0`, class: cls, name: className(cls), standIn: true, controls: [] }]; }
  if (app.filter !== 'all') return c.hub.list().filter((d) => d.id === app.filter);
  return c.hub.list();
}
const bindingsOf = (d) => (d.standIn ? app.controls.bindingsFor(d) : app.controls.bindingsFor(d));
const keyFor = (d) => (app.perDevice && !d.standIn ? d.id : d.class);

export function renderBindings() {
  const c = app.controls;
  const host = $('#bindingTable');
  const devs = shownDevices();
  const conflicts = c.conflicts();
  const conflicted = new Set(conflicts.filter((p) => p.level !== 'info').flatMap((p) => p.actions));
  const avail = new Set(c.catalog.actionsOf(c.vehicle));
  const one = devs.length === 1 && !devs[0].standIn ? devs[0] : null;
  const filters = $('.filters');
  let per = $('#perDevice');
  if (!per) {
    per = h('label.chk', { title: 'Save new bindings for this one device only (useful with two identical devices)' }, h('input#perDeviceBox', { type: 'checkbox', onchange: (e) => { app.perDevice = e.target.checked; } }), 'Only this device');
    per.id = 'perDevice';
    filters.append(per);
  }
  per.hidden = !one;
  if (!one) app.perDevice = false;
  $('#perDeviceBox').checked = app.perDevice;
  const tables = [];
  // the vehicle's own domains first (deepest type first), then the inherited ones (camera, menus last)
  const order = [];
  for (const tid of c.catalog.chain(c.vehicle).reverse()) for (const d of c.catalog.type(tid).domains || []) if (!order.includes(d)) order.push(d);
  for (const d of c.catalog.domains.keys()) if (!order.includes(d)) order.push(d);
  for (const dom of order) {
    const info = c.catalog.domains.get(dom);
    const ids = info.actions.filter((a) => avail.has(a));
    if (!ids.length) continue;
    const rows = [];
    for (const id of ids) {
      const a = c.catalog.action(id);
      if (app.find && !(`${a.label} ${a.id} ${a.help || ''}`.toLowerCase().includes(app.find))) continue;
      const chips = [];
      let userCount = 0;
      for (const d of devs) {
        const b = bindingsOf(d).get(id);
        if (!b) continue;
        b.inputs.forEach((inp, idx) => {
          if (b.source.kind === 'user') userCount++;
          const editing = app.editing && app.editing.action === id && app.editing.device === d.id && app.editing.index === idx;
          chips.push(h('span.chip' + (b.source.kind === 'user' ? '.user' : '') + (editing ? '.editing' : ''),
            { title: `${b.source.kind === 'user' ? 'Yours' : 'Default'} (${c.catalog.type(b.source.type)?.name || b.source.type}${b.source.key && isDeviceId(b.source.key) ? ', this device only' : ''})` },
            devs.length > 1 ? h('span.dev', d.name + ':') : null, describeInput(inp),
            h('button', { type: 'button', title: 'Edit', 'aria-label': `Edit ${describeInput(inp)}`, onclick: () => { app.editing = { action: id, device: d.id, index: idx }; renderBindings(); } }, '\u270E'),
            h('button', { type: 'button', title: 'Remove', 'aria-label': `Remove ${describeInput(inp)}`, onclick: () => removeInput(d, id, idx) }, '\u00D7')));
        });
        if (b.unbound && devs.length === 1) chips.push(h('span.none', `not bound for this vehicle (${c.catalog.type(b.source.type)?.name})`));
      }
      if (app.onlyBound && !chips.length) continue;
      const editor = app.editing?.action === id ? renderEditor(id) : null;
      rows.push(h('tr' + (conflicted.has(id) ? '.conflict' : ''), { dataset: { action: id } },
        h('td.act', h('div.lab', a.label), h('div.id', a.id), a.help ? h('div.muted.small', a.help) : null),
        h('td.type', a.type + (a.positions ? ` (${a.positions.length})` : '')),
        h('td.val', { dataset: { val: id } }, fmt(c.value(id))),
        h('td', h('div.chips', chips.length ? chips : h('span.none', devs.length ? 'nothing bound' : 'no device')), editor),
        h('td.ops', h('button.small' + (!chips.length ? '.primary' : ''), { type: 'button', dataset: { bind: id }, disabled: !!app.capturing, onclick: () => bind(id) }, 'Bind'), ' ',
          userCount ? confirmButton('Reset', 'Sure?', () => resetAction(id), 'small') : null)));
    }
    if (rows.length) tables.push(h('table.bind', h('caption', info.label, ' ', h('small', info.help)), h('tbody', rows)));
  }
  fill(host, tables.length ? tables : h('p.muted', 'No actions match.'));
}

function renderEditor(actionId) {
  const c = app.controls;
  const d = shownDevices().find((x) => x.id === app.editing.device);
  if (!d) return null;
  const a = c.catalog.action(actionId);
  const inputs = bindingsOf(d).get(actionId)?.inputs || [];
  const inp = { ...inputs[app.editing.index] };
  const modes = ['(automatic)', 'direct', 'push', 'rate', 'hold', 'toggle', 'follow', 'press', 'step', 'next', 'prev', 'set', 'map', 'zones', 'threshold'];
  const ctl = h('input', { value: inp.control || '', size: 16, 'aria-label': 'Control' });
  const mode = h('select', { 'aria-label': 'Mode' }, modes.map((m) => h('option', { value: m === '(automatic)' ? '' : m }, m)));
  mode.value = inp.mode || '';
  const val = h('input', { value: inp.value ?? '', size: 6, 'aria-label': 'Value' });
  const inv = h('input', { type: 'checkbox', checked: !!inp.invert });
  const range = h('select', { 'aria-label': 'Range' }, ['full', 'upper', 'lower'].map((r) => h('option', { value: r }, r)));
  range.value = inp.range || 'full';
  const mods = h('input', { value: (inp.modifiers || []).join(', '), size: 16, placeholder: 'key:AltLeft', 'aria-label': 'Modifiers' });
  const msg = h('span.problems');
  const save = () => {
    const out = { control: ctl.value.trim() };
    if (mode.value) out.mode = mode.value;
    if (val.value !== '') out.value = isFinite(Number(val.value)) && val.value.trim() !== '' ? Number(val.value) : val.value;
    if (inv.checked) out.invert = true;
    if (range.value !== 'full') out.range = range.value;
    const m = mods.value.split(',').map((s) => s.trim()).filter(Boolean);
    if (m.length) out.modifiers = m;
    for (const k of ['positions', 'threshold', 'wrap', 'share', 'repeat']) if (inp[k] !== undefined) out[k] = inp[k];
    if (!inputMode(a, out)) { msg.textContent = `That input can't drive a ${a.type} action in this mode.`; return; }
    const list = inputs.map((x, i) => (i === app.editing.index ? out : x));
    c.store.setBinding(app.level, keyFor(d), actionId, list);
    app.editing = null;
    renderBindings();
    status(`${a.label}: saved for ${levelName()}.`, 'ok');
  };
  return h('div.editor',
    h('label', 'Control ', ctl), h('label', 'Mode ', mode), h('label', 'Value ', val), h('label', inv, ' Invert'), h('label', 'Range ', range),
    h('label', 'Modifiers ', mods), h('button.small.primary', { type: 'button', onclick: save }, 'Save'),
    h('button.small', { type: 'button', onclick: () => { app.editing = null; renderBindings(); } }, 'Cancel'), msg);
}

const levelName = () => { const c = app.controls; return app.level === 'base' ? 'every vehicle' : c.catalog.type(app.level).name; };

function removeInput(d, actionId, idx) {
  const c = app.controls;
  const inputs = bindingsOf(d).get(actionId)?.inputs || [];
  const list = inputs.filter((_, i) => i !== idx);
  c.store.setBinding(app.level, keyFor(d), actionId, list.length ? list : null);
  app.editing = null;
  renderBindings();
  renderConflictCount();
  status(`${c.catalog.action(actionId).label}: removed ${describeInput(inputs[idx])} (${levelName()}).`, 'ok');
}

function resetAction(actionId) {
  const c = app.controls;
  const keys = new Set(shownDevices().flatMap((d) => [d.class, d.id]));
  let n = 0;
  for (const vt of c.catalog.chain(c.vehicle)) for (const k of keys) if (c.store.resetAction(vt, k, actionId)) n++;
  renderBindings();
  renderConflictCount();
  status(`${c.catalog.action(actionId).label}: back to the default${n ? '' : ' (it already was)'}.`, 'ok');
}

// ------------------------------------------------------------------------------------------------ bind by pressing
function directionWords(a, sign) {
  const plus = { 'flight.pitch': 'pull back (nose up)', 'flight.roll': 'right', 'flight.yaw': 'right pedal' }[a.id];
  if (a.type === 'axis') return sign > 0 ? (plus || 'the + direction (right / up / forward)') : 'the other direction';
  if (a.type === 'half-axis') return sign > 0 ? 'toward full (more)' : 'toward less';
  if (a.type === 'switch') return sign > 0 ? 'the next position' : 'the previous position';
  if (a.type === 'step') return sign > 0 ? '+1' : '-1';
  return '';
}

function autoPositions(device, control, action) {
  const k = (device.controls || []).find((x) => x.id === control);
  const out = {};
  for (const p of k?.positions || []) {
    const lp = String(p).toLowerCase();
    const hit = action.positions.find((q) => String(q).toLowerCase() === lp) ?? action.positions.find((q) => String(q).toLowerCase().startsWith(lp));
    if (hit !== undefined) out[p] = hit;
  }
  return Object.keys(out).length ? out : undefined;
}

/** Turn a captured control into an input for the action (second = the other direction of a key pair). */
export function inputFromCapture(a, hit, second = false) {
  const sign = second ? -1 : 1;
  if (hit.kind === 'hat' && a.type !== 'hat') hit = { ...hit, kind: 'button', control: `${hit.control}:${hit.value}` };
  const { control } = hit;
  switch (hit.kind) {
    case 'axis': {
      const neg = hit.direction < 0;
      if (a.type === 'axis') return { control, ...(neg ? { invert: true } : {}) };
      if (a.type === 'half-axis') return hit.range === 'unit' ? { control, ...(neg ? { invert: true } : {}) } : { control, range: neg ? 'lower' : 'upper' };
      if (a.type === 'switch') return { control, mode: 'zones', ...(neg ? { invert: true } : {}) };
      return { control, mode: 'threshold', ...(hit.range === 'unit' ? {} : { range: neg ? 'lower' : 'upper' }) };
    }
    case 'button':
      if (a.type === 'axis' || a.type === 'half-axis') return a.spring === false ? { control, value: (a.type === 'half-axis' ? 0.5 : 0.25) * sign } : { control, value: sign };
      if (a.type === 'switch') return { control, mode: second ? 'prev' : 'next' };
      if (a.type === 'step') return { control, value: sign };
      if (a.type === 'hat') return { control, mode: 'set', value: 'up' };
      return { control };
    case 'hat': return { control };
    case 'switch':
      if (a.type === 'toggle') return { control, mode: 'follow' };
      if (a.type === 'momentary') return { control, mode: 'press' };
      if (a.type === 'switch') return { control, mode: 'set', value: a.positions[a.positions.length - 1] };
      return { control };
    case 'select':
      if (a.type === 'switch') { const positions = autoPositions(hit.device, control, a); return { control, mode: 'map', ...(positions ? { positions } : {}) }; }
      if (a.type === 'toggle') return { control, mode: 'map', positions: { [hit.value]: true } };
      return { control, value: hit.value };
    case 'encoder':
      if (a.type === 'axis' || a.type === 'half-axis') return { control, mode: 'rate', value: 0.02 * Math.sign(hit.direction || 1) };
      if (a.type === 'step') return { control, value: Math.sign(hit.direction || 1) };
      if (a.type === 'switch') return { control, mode: 'next' };
      return { control };
  }
  return { control };
}

async function captureOnce(text) {
  const c = app.controls;
  const banner = $('#captureBanner');
  const p = c.hub.capture({ timeout: 10000, devices: app.filter !== 'all' && !app.filter.startsWith('class:') ? [app.filter] : null });
  app.capturing = p;
  fill(banner, h('span', text), h('button.small', { type: 'button', onclick: () => p.cancel() }, 'Cancel'));
  banner.hidden = false;
  for (const b of $$('[data-bind]')) b.disabled = true;
  try { return await p; } finally {
    app.capturing = null;
    banner.hidden = true;
    for (const b of $$('[data-bind]')) b.disabled = false;
  }
}

export async function bind(actionId) {
  const c = app.controls;
  const a = c.catalog.action(actionId);
  const where = app.filter === 'all' ? 'on any device' : `on ${shownDevices()[0]?.name}`;
  let hit = await captureOnce(`${a.label}: press a key or button, or move a control ${where}${['axis', 'half-axis', 'switch', 'step'].includes(a.type) ? ' toward ' + directionWords(a, 1) : ''}. Esc cancels.`);
  if (!hit || hit.control === 'key:Escape') { status('Binding cancelled.'); return; }
  const inputs = [inputFromCapture(a, hit)];
  const needsPair = ['button'].includes(hit.kind) && ['axis', 'half-axis', 'switch', 'step'].includes(a.type);
  if (needsPair) {
    await new Promise((r) => setTimeout(r, 150));
    const hit2 = await captureOnce(`${a.label}: now the one for ${directionWords(a, -1)} on ${hit.device.name} (Esc skips).`);
    if (hit2 && hit2.control !== 'key:Escape' && hit2.device.id === hit.device.id) inputs.push(inputFromCapture(a, hit2, true));
  }
  const d = hit.device;
  const key = keyFor(d);
  const current = (bindingsOf(d).get(actionId)?.inputs || []).filter((x) => !inputs.some((n) => n.control === x.control && JSON.stringify(n.modifiers || []) === JSON.stringify(x.modifiers || [])));
  c.store.setBinding(app.level, key, actionId, [...current, ...inputs]);
  renderBindings();
  renderConflictCount();
  const row = document.querySelector(`tr[data-action="${CSS.escape(actionId)}"]`);
  row?.classList.add('flash'); setTimeout(() => row?.classList.remove('flash'), 1200);
  const clash = c.conflicts().find((p) => p.actions.includes(actionId) && p.level !== 'info');
  status(`${a.label}: ${inputs.map(describeInput).join(' / ')} on ${d.name}, saved for ${levelName()}.${clash ? ' Conflict: ' + clash.message : ''}`, clash ? 'warn' : 'ok');
}

// ------------------------------------------------------------------------------------------------ conflicts
function renderConflictCount() {
  const list = app.controls.conflicts();
  const el = $('#conflictCount');
  const bad = list.filter((p) => p.level !== 'info').length;
  el.textContent = String(bad);
  el.className = 'pill' + (list.some((p) => p.level === 'error') ? ' err' : bad ? ' warn' : ' ok');
}

function renderConflicts() {
  const c = app.controls;
  const list = c.conflicts();
  const unbound = c.unbound();
  fill($('#conflictList'),
    list.length ? list.map((p) => h('div.issue.' + p.level, h('span.pill.' + (p.level === 'error' ? 'err' : p.level === 'warning' ? 'warn' : ''), p.level), h('span.msg', p.message),
      h('button.small', { type: 'button', onclick: () => showAction(p.actions[0]) }, 'Show')))
      : h('p', h('span.pill.ok', 'ok'), ' No conflicts for ', c.catalog.type(c.vehicle).name, ' with the connected devices.'),
    h('h3', 'Not bound on any connected device ', h('small', `(${unbound.length})`)),
    h('p.muted.small', unbound.map((id) => c.catalog.action(id).label).join(', ') || 'Everything has an input.'));
}

function showAction(id) {
  app.find = ''; $('#find').value = '';
  app.onlyBound = false; $('#onlyBound').checked = false;
  selectTab('bindings');
  const row = document.querySelector(`tr[data-action="${CSS.escape(id)}"]`);
  if (row) { row.scrollIntoView({ block: 'center' }); row.classList.add('flash'); setTimeout(() => row.classList.remove('flash'), 1500); }
}

// ------------------------------------------------------------------------------------------------ live monitor
function renderMonitor(full = false) {
  const c = app.controls;
  const host = $('#monitorDevices');
  if (full || host.childElementCount !== (c.frames || []).length) {
    fill(host, (c.frames || []).map(({ device: d }) => h('div.mon', h('h4', d.name, ' ', h('small.muted', className(d.class))),
      h('div.grid', (d.controls || []).filter((k) => k.kind !== 'key' || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft'].includes(k.id.slice(4)) || false)
        .map((k) => h('div.cell', { dataset: { cell: `${d.id}|${k.id}` } }, h('span.k', { title: k.id }, k.label || k.id), k.kind === 'axis' ? meter(0, k.range) : null, h('b', '')))))));
  }
  for (const { device: d, raw, frame } of c.frames || []) {
    for (const k of d.controls || []) {
      const cell = host.querySelector(`[data-cell="${CSS.escape(d.id + '|' + k.id)}"]`);
      if (!cell) continue;
      const v = k.kind === 'axis' ? frame[k.id] : raw[k.id];
      cell.querySelector('b').textContent = fmt(v ?? (k.kind === 'axis' ? 0 : ''));
      if (k.kind === 'axis') fill(cell.querySelector('.meter'), meter(v, k.range).firstChild);
    }
  }
  const acts = $('#monitorActions');
  const ids = c.catalog.actionsOf(c.vehicle);
  if (full || acts.childElementCount !== 1) {
    fill(acts, h('div.mon', h('div.grid', ids.map((id) => h('div.cell', { dataset: { act: id } }, h('span.k', { title: id }, c.catalog.action(id).label), h('b', ''))))));
  }
  for (const id of ids) {
    const cell = acts.querySelector(`[data-act="${CSS.escape(id)}"] b`);
    if (cell) { const v = c.value(id); cell.textContent = fmt(v); cell.style.color = v && v !== 'center' && v !== 'off' ? '' : '#5c6670'; }
  }
}

// ------------------------------------------------------------------------------------------------ loop
function loop(t) {
  const c = app.controls;
  c.poll();
  if (t - app.lastDom > 66) {
    app.lastDom = t;
    renderMini();
    if (app.tab === 'monitor') renderMonitor();
    if (app.tab === 'bindings') for (const td of $$('td.val')) td.textContent = fmt(c.value(td.dataset.val));
  }
  if (app.calTick) app.calTick(t);
  requestAnimationFrame(loop);
}

init().catch((e) => { status(`Could not start: ${e.message}`, 'err'); console.error(e); });
