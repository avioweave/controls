// Import / export view: everything, one vehicle type, or one controller; download, copy, save to a folder, share
// link; upload, paste, drop; preview before applying; resets.
import { encodeShare, decodeShare, fileNameFor, describeInput } from '../src/index.js';
import { h, $, fill, status, confirmButton, download, copyText } from './ui.js';

export function renderFiles(app) {
  const c = app.controls;
  const host = $('#filesView');
  const devs = c.hub.list();
  const vehicleName = c.catalog.type(c.vehicle).name;
  const kindSel = (v) => h('input', { type: 'radio', name: 'exportKind', value: v, checked: (app.exportKind || (app.exportDevice ? 'device' : 'all')) === v,
    onchange: () => { app.exportKind = v; } });
  const devSel = h('select#exportDevice', { 'aria-label': 'Which device' },
    h('optgroup', { label: 'One device' }, devs.map((d) => h('option', { value: d.id }, d.name))),
    h('optgroup', { label: 'Every device of a class' }, [...new Set([...devs.map((d) => d.class), ...Object.values(c.store.profile.devices).map((d) => d.class)])]
      .map((k) => h('option', { value: k }, `Every ${k}`))));
  if (app.exportDevice) devSel.value = app.exportDevice;
  const doc = () => {
    const kind = host.querySelector('input[name=exportKind]:checked')?.value || 'all';
    return c.store.export({ kind, vehicle: c.vehicle, device: devSel.value });
  };
  const text = () => JSON.stringify(doc(), null, 2);
  const exportBox = h('div.box',
    h('h3', 'Export'),
    h('fieldset', h('legend.muted.small', 'What'),
      h('label', kindSel('all'), 'Everything (every vehicle, device, calibration and cockpit)'),
      h('label', kindSel('vehicle'), `This vehicle type: ${vehicleName}`),
      h('label', kindSel('device'), 'One controller: ', devSel)),
    h('div.actions',
      h('button.primary', { type: 'button', id: 'exportDownload', onclick: () => { const d = doc(); download(fileNameFor(d), JSON.stringify(d, null, 2)); status(`Downloaded ${fileNameFor(d)}.`, 'ok'); } }, 'Download file'),
      h('button', { type: 'button', id: 'exportCopy', onclick: async () => { app.lastExport = text(); status((await copyText(app.lastExport)) ? 'Copied. Paste it anywhere.' : 'Copy failed: select the text below instead.', 'ok'); showText(app.lastExport); } }, 'Copy'),
      h('button', { type: 'button', id: 'exportFolder', onclick: () => saveToFolder(doc()) }, 'Save to folder (USB stick)...'),
      h('button', { type: 'button', id: 'exportShare', onclick: async () => {
        const link = `${location.origin}${location.pathname}#preset=${await encodeShare(doc())}`;
        app.lastShare = link;
        status((await copyText(link)) ? `Share link copied (${link.length} characters).` : 'Copy failed: the link is below.', 'ok');
        showText(link);
      } }, 'Copy share link')),
    h('textarea#exportText', { readonly: true, hidden: true, 'aria-label': 'Exported text' }));
  const showText = (t) => { const ta = $('#exportText'); ta.hidden = false; ta.value = t; };

  const paste = h('textarea#importText', { placeholder: 'Paste an AvioWeave Controls file here, or drop a file on the box.', 'aria-label': 'Import text' });
  const preview = h('div.preview#importPreview');
  const mode = (v, label) => h('label', h('input', { type: 'radio', name: 'importMode', value: v, checked: v === 'merge' }), label);
  const file = h('input', { type: 'file', accept: '.json,application/json', id: 'importFile', onchange: async (e) => { const f = e.target.files[0]; if (f) { paste.value = await f.text(); doPreview(); } } });
  const drop = h('div.drop', 'Drop a .json file here');
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', async (e) => { e.preventDefault(); drop.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { paste.value = await f.text(); doPreview(); } });
  const opts = () => ({ mode: host.querySelector('input[name=importMode]:checked')?.value || 'merge', targetDevice: $('#importTarget')?.value || null });
  const doPreview = () => {
    if (!paste.value.trim()) { fill(preview); return; }
    try {
      const { doc: d, steps, summary } = c.store.preview(paste.value, opts());
      const targets = d.kind === 'device' && d.scope.device.includes('/') ? devs.filter((x) => x.class === d.scope.class) : [];
      fill(preview,
        h('div', h('b', d.kind === 'all' ? 'Everything' : d.kind === 'vehicle' ? `Vehicle type: ${c.catalog.type(d.scope.vehicle)?.name || d.scope.vehicle}` : `Controller: ${d.scope.device}`),
          steps.length ? h('span.muted', ` (upgraded from an older version: ${steps.join(', ')})`) : null),
        h('ul', h('li', `${summary.actions} binding${summary.actions === 1 ? '' : 's'} in ${summary.vehicles.length} vehicle type${summary.vehicles.length === 1 ? '' : 's'}`),
          h('li', `${summary.devices} device calibration${summary.devices === 1 ? '' : 's'}`), h('li', `${summary.cockpits} cockpit config${summary.cockpits === 1 ? '' : 's'}`)),
        targets.length ? h('label', 'Put it on ', h('select#importTarget', { onchange: doPreview }, h('option', { value: '' }, `${d.scope.device} (as saved)`), targets.map((t) => h('option', { value: t.id }, t.name)))) : null,
        h('div.actions', h('button.primary#importApply', { type: 'button', onclick: apply }, 'Apply')));
    } catch (e) {
      fill(preview, h('div.problems', e.message), e.problems ? h('ul.problems', e.problems.slice(0, 12).map((p) => h('li', `${p.path}: ${p.message}`))) : null);
    }
  };
  const apply = () => {
    try {
      const { summary } = c.store.import(paste.value, opts());
      status(`Imported: ${summary.actions} bindings, ${summary.devices} calibrations, ${summary.cockpits} cockpit configs (${summary.mode}).`, 'ok');
      paste.value = ''; fill(preview);
      if (location.hash.startsWith('#preset=')) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) { status(`Import failed: ${e.message}`, 'err'); }
  };
  paste.addEventListener('input', doPreview);
  const importBox = h('div.box', h('h3', 'Import'), h('div.row', file), drop, paste,
    h('fieldset', h('legend.muted.small', 'How'), mode('merge', 'Merge: the file\'s bindings replace the same ones; the rest stays'),
      mode('replace', 'Replace: clear what the file covers first (everything, the vehicle type, or the controller)')),
    preview);
  importBox.addEventListener('change', (e) => { if (e.target.name === 'importMode') doPreview(); });

  const resetBox = h('div.box', h('h3', 'Back to the defaults'),
    h('p.muted.small', 'Resets only your changes; the defaults come from the vehicle types and never go away.'),
    h('div.actions',
      confirmButton(`Reset ${vehicleName} (every device)`, 'Click again to reset', () => { c.store.resetVehicle(c.vehicle); status(`${vehicleName}: back to the defaults.`, 'ok'); }),
      confirmButton('Reset everything', 'Click again: every vehicle, device and calibration', () => {
        c.store.import({ format: 'avioweave-controls', version: 1, kind: 'all', devices: {}, overrides: {}, cockpits: {}, settings: { vehicle: c.vehicle } }, { mode: 'replace' });
        status('Everything is back to the defaults.', 'ok');
      })));
  fill(host, h('div.files', exportBox, importBox), resetBox,
    h('p.muted.small', 'Files are plain JSON (format "avioweave-controls", version 1). The format is documented in docs/FORMAT.md in the source.'));
  app.exportDevice = null;
  if (app.pendingImport) { paste.value = app.pendingImport; app.pendingImport = null; doPreview(); }
}

async function saveToFolder(doc) {
  const name = fileNameFor(doc);
  const text = JSON.stringify(doc, null, 2);
  if (!window.showDirectoryPicker) { download(name, text); status(`This browser can't pick a folder; downloaded ${name} instead (move it to the USB stick).`); return; }
  try {
    const dir = await window.showDirectoryPicker({ id: 'avioweave-controls', mode: 'readwrite' });
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    await w.write(text);
    await w.close();
    status(`Saved ${name} in ${dir.name}.`, 'ok');
  } catch (e) {
    if (e.name !== 'AbortError') { download(name, text); status(`Couldn't write to that folder (${e.message}); downloaded instead.`, 'warn'); }
  }
}

export async function importShareLink(app, text) {
  try {
    const doc = await decodeShare(text);
    app.pendingImport = JSON.stringify(doc, null, 2);
    renderFiles(app);
    status('A shared preset is ready to look at: check it, then Apply.', 'ok');
  } catch (e) { status(`That share link can't be read: ${e.message}`, 'err'); }
}

export { describeInput };
