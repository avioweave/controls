#!/usr/bin/env node
// Write docs/DEFAULTS.md: every vehicle type's resolved default bindings per device class (generated from the catalog).
//   node scripts/defaults-doc.mjs          write it
//   node scripts/defaults-doc.mjs --check  exit 1 if stale (npm test runs this)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultCatalog, resolveBindings, describeInput, DEVICE_CLASSES } from '../src/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NAMES = { keyboard: 'Keyboard', mouse: 'Mouse', gamepad: 'Game controller', yoke: 'Yoke', 'rudder-pedals': 'Rudder pedals',
  'hotas-stick': 'HOTAS stick', 'hotas-throttle': 'HOTAS throttle', 'throttle-quadrant': 'Throttle quadrant', 'power-levers': 'Lever box',
  knob: 'Knob', 'multi-panel': 'Multi panel', 'radio-panel': 'Radio panel', 'switch-panel': 'Switch panel', 'instrument-panel': 'Instrument panel',
  'generic-hid': 'Other controller' };

export function defaultsDoc() {
  const c = defaultCatalog();
  const out = ['# Default bindings', '',
    'Generated from `catalog/` by `node scripts/defaults-doc.mjs` (a test keeps it current). Each vehicle type shows what',
    'it resolves to after inheritance: its own defaults plus everything from its parents. The "from" column names the type',
    'that set the binding. Device classes with nothing for a type are left out.', ''];
  const order = [];
  const walk = (n, d) => { order.push([n.id, d]); n.children.forEach((ch) => walk(ch, d + 1)); };
  walk(c.tree(), 0);
  out.push('Contents: ' + order.map(([id]) => `[${c.type(id).name}](#${slug(id)})`).join(', '), '');
  for (const [id] of order) {
    const t = c.type(id);
    out.push(`<a id="${slug(id)}"></a>`, '', `## ${t.name}`, '', `\`${id}\`${t.parent ? ` (parent \`${t.parent}\`)` : ''}. ${t.description || ''}`, '');
    for (const cls of DEVICE_CLASSES) {
      const b = resolveBindings(c, {}, id, { id: `${cls}/0000:0000/1`, class: cls });
      const rows = [...b].filter(([, v]) => v.inputs.length);
      if (!rows.length) continue;
      out.push(`**${NAMES[cls] || cls}**`, '', '| Action | Inputs | From |', '| --- | --- | --- |');
      for (const [a, v] of rows) out.push(`| ${c.action(a).label} | ${v.inputs.map(describeInput).join(', ').replace(/\|/g, '\\|')} | ${v.source.type} |`);
      out.push('');
    }
  }
  return out.join('\n');
}
const slug = (id) => 'type-' + id.replace(/\//g, '-');

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = join(ROOT, 'docs/DEFAULTS.md');
  const text = defaultsDoc();
  if (process.argv.includes('--check')) {
    let old = '';
    try { old = readFileSync(file, 'utf8'); } catch {}
    if (old !== text) { console.error('docs/DEFAULTS.md is stale: run node scripts/defaults-doc.mjs'); process.exit(1); }
    console.log('defaults doc up to date');
  } else { writeFileSync(file, text); console.log('wrote docs/DEFAULTS.md'); }
}
