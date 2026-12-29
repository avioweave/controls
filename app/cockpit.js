// Cockpit view: the vehicle cockpit config from the cockpit designer, its eye point, and which on-screen controls
// map to which bindings.
import { validateCockpitConfig, defaultCockpitConfig, cockpitBindingRows, describeInput, COCKPIT_FORMAT } from '../src/index.js';
import { h, $, fill, status, confirmButton } from './ui.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}, ...kids) => { const el = document.createElementNS(SVGNS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); for (const k of kids) el.append(k); return el; };

export function renderCockpit(app) {
  const c = app.controls;
  const host = $('#cockpitView');
  const cfg = c.cockpit();
  const own = c.store.cockpit(c.vehicle);
  const from = cfg && !own ? c.catalog.chain(c.vehicle).reverse().find((id) => c.store.cockpit(id)) : null;
  const file = h('input#cockpitFile', { type: 'file', accept: '.json,application/json', onchange: async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { importCockpit(app, JSON.parse(await f.text())); } catch (err) { status(`Cockpit file: ${err.message}`, 'err'); }
    e.target.value = '';
  } });
  const intro = h('p.muted', 'The cockpit designer (dashboard builder) exports a vehicle cockpit config: where the pilot\'s eyes are, where they look, how far the head turns, and the dashboard. Import it here; the AvioWeave Sim then uses it for the cockpit view of this vehicle. ',
    h('a', { href: 'https://avioweave.github.io/cockpit-designer/', target: '_blank', rel: 'noopener' }, 'Open the cockpit designer'), '.');
  const tools = h('div.row', h('label', 'Import a cockpit config ', file),
    !cfg ? h('button', { type: 'button', id: 'cockpitStart', onclick: () => { c.store.setCockpit(c.vehicle, defaultCockpitConfig(c.vehicle, c.catalog.type(c.vehicle).name)); renderCockpit(app); status('A starting cockpit config was made from the vehicle family defaults.', 'ok'); } }, 'Start from the defaults') : null,
    own ? confirmButton('Remove', 'Remove? click again', () => { c.store.setCockpit(c.vehicle, null); renderCockpit(app); status('Cockpit config removed; the sim keeps its own camera.', 'ok'); }) : null);
  if (!cfg) { fill(host, intro, tools, h('p', 'No cockpit config for ', h('b', c.catalog.type(c.vehicle).name), ' yet. Without one the sim keeps its built-in cockpit camera.')); return; }

  const e = cfg.eye;
  const num = (label, path, step = 0.01, value) => {
    const inp = h('input', { type: 'number', step, value: value ?? '', 'aria-label': label, disabled: !own });
    inp.addEventListener('change', () => {
      const next = structuredClone(own);
      const v = Number(inp.value);
      if (!Number.isFinite(v)) return;
      let o = next.eye;
      const keys = path.split('.');
      for (const k of keys.slice(0, -1)) o = (o[k] ||= {});
      const last = keys[keys.length - 1];
      if (/^\d$/.test(last)) o[Number(last)] = v; else o[last] = v;
      const problems = validateCockpitConfig(next);
      if (problems.length) { status(`${label}: ${problems[0].message}`, 'err'); inp.value = value; return; }
      c.store.setCockpit(c.vehicle, next);
      status(`${label} saved.`, 'ok');
    });
    return h('label', label, inp);
  };
  const L = e.limits || {};
  const eye = h('div.eye',
    num('Field of view (deg, vertical)', 'fov', 1, e.fov ?? 60),
    num('Look down/up (deg)', 'look.pitch', 1, e.look?.pitch ?? 0), num('Look left/right (deg)', 'look.yaw', 1, e.look?.yaw ?? 0),
    num('Eye right of default (m)', 'position.0', 0.01, e.position[0]), num('Eye above default (m)', 'position.1', 0.01, e.position[1]),
    num('Eye behind default (m)', 'position.2', 0.01, e.position[2]),
    num('Head turn left limit (deg)', 'limits.yaw.0', 1, L.yaw?.[0]), num('Head turn right limit (deg)', 'limits.yaw.1', 1, L.yaw?.[1]),
    num('Look down limit (deg)', 'limits.pitch.0', 1, L.pitch?.[0]), num('Look up limit (deg)', 'limits.pitch.1', 1, L.pitch?.[1]));
  const rows = cockpitBindingRows(cfg, c.resolved(), c.catalog);
  fill(host, intro, tools,
    h('h3', cfg.name || c.catalog.type(cfg.vehicleType)?.name || cfg.vehicleType, ' ', h('small', from ? `(inherited from ${c.catalog.type(from).name})` : cfg.source?.app ? `from ${cfg.source.app}` : '')),
    h('p.muted.small', `Eye reference: ${e.reference || 'vehicle-default'} (offsets from the sim's own pilot eye point). Look around in the sim with the "Look" actions and the hat; Recenter puts the view back.`),
    eye,
    cfg.panel || cfg.instruments?.length ? panelPicture(cfg, rows) : null,
    rows.length ? h('table.rows#cockpitRows', h('thead', h('tr', h('th', 'Instrument'), h('th', 'On-screen control'), h('th', 'Action'), h('th', 'Bound to'))),
      h('tbody', rows.map((r) => h('tr', h('td', r.instrument.title || r.instrument.type), h('td', r.control.label || r.control.id),
        h('td', r.action ? r.label : h('span.muted', 'panel only')),
        h('td', r.inputs.length ? r.inputs.map((x) => `${x.device.name}: ${describeInput(x.input)}`).join(', ') : h('span.muted', r.action ? 'nothing bound' : '')))))) : h('p.muted', 'This config lists no on-screen controls.'),
    cfg.devices?.length ? h('p.small', 'Hardware on this panel: ', cfg.devices.map((d) => d.deviceClass || d.device).join(', '), '.') : null);
}

function panelPicture(cfg, rows) {
  const W = cfg.panel?.width || Math.max(100, ...(cfg.instruments || []).map((i) => (i.rect?.x || 0) + (i.rect?.w || 0)));
  const H = cfg.panel?.height || Math.max(60, ...(cfg.instruments || []).map((i) => (i.rect?.y || 0) + (i.rect?.h || 0)));
  const bound = new Set(rows.filter((r) => r.inputs.length).map((r) => r.instrument.id));
  const svg = s('svg', { viewBox: `-4 -4 ${W + 8} ${H + 8}`, class: 'cockpit-panel', role: 'img', 'aria-label': 'Dashboard layout' });
  svg.append(s('rect', { x: 0, y: 0, width: W, height: H, rx: 6, fill: '#0b0f14', stroke: '#30363d' }));
  for (const it of cfg.instruments || []) {
    const r = it.rect;
    if (!r) continue;
    svg.append(s('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 4, class: 'inst' + (bound.has(it.id) ? ' bound' : '') }));
    const label = it.title || it.type;
    const fs = Math.max(5, Math.min(13, r.w / 9, (r.w - 6) / (label.length * 0.58)));   // fit the box
    svg.append(s('text', { x: r.x + r.w / 2, y: r.y + r.h / 2, 'text-anchor': 'middle', 'font-size': fs }, label));
    const n = (it.controls || []).length;
    if (n) svg.append(s('text', { x: r.x + r.w / 2, y: r.y + r.h / 2 + fs + 2, 'text-anchor': 'middle', class: 'sub', 'font-size': fs * 0.75 }, `${n} control${n > 1 ? 's' : ''}`));
  }
  for (const d of cfg.devices || []) {
    const r = d.rect;
    if (!r) continue;
    svg.append(s('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 4, class: 'dev' }));
    svg.append(s('text', { x: r.x + 4, y: r.y + 12 }, d.deviceClass || d.device));
  }
  return svg;
}

function importCockpit(app, cfg) {
  const c = app.controls;
  const problems = validateCockpitConfig(cfg);
  if (problems.length) {
    status(`That isn't a valid ${COCKPIT_FORMAT} file: ${problems.slice(0, 3).map((p) => `${p.path} ${p.message}`).join('; ')}`, 'err');
    return;
  }
  const target = c.catalog.resolveTypeId(cfg.vehicleType);
  c.store.setCockpit(target, cfg);
  if (target !== c.vehicle) {
    status(`Cockpit config saved for ${c.catalog.type(target).name} (the file's vehicle type).`, 'ok');
  } else status(`Cockpit config saved for ${c.catalog.type(target).name}.`, 'ok');
  renderCockpit(app);
}
