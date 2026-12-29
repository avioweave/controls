#!/usr/bin/env node
// Copy pinned AvioWeave device libraries into vendor/<name>/ (src/ + LICENSE + VERSION.md).
//
//   node scripts/sync-vendor.mjs                 every library, newest tag (or main when it has no tag)
//   node scripts/sync-vendor.mjs yoke --ref v0.1.3
//   node scripts/sync-vendor.mjs --from-dir ~/dev   use local clones named avioweave-<lib> (default: clone GitHub)
//
// Controls never edits vendored files: fix the library, tag it, sync again.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, mkdirSync, writeFileSync, existsSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

export const LIBRARIES = ['yoke', 'rudder-pedals', 'hotas', 'throttle-quadrant', 'power-levers', 'knob', 'multi-panel',
  'radio-panel', 'switch-panel', 'instrument-panel', 'usb-tester'];

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let ref = null, fromDir = null;
const names = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--ref') ref = args[++i];
  else if (args[i] === '--from-dir') fromDir = args[++i];
  else names.push(args[i]);
}
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

for (const name of names.length ? names : LIBRARIES) {
  if (!LIBRARIES.includes(name)) throw new Error(`unknown library ${name}`);
  const tmp = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'avw-vendor-'));
  let repo = fromDir ? join(fromDir.replace(/^~/, process.env.HOME), `avioweave-${name}`) : null;
  if (!repo || !existsSync(repo)) {
    repo = join(tmp, 'clone');
    execFileSync('git', ['clone', '-q', '--filter=blob:none', `https://github.com/avioweave/${name}.git`, repo]);
  }
  const tags = git(repo, 'tag', '--sort=-v:refname', '--list', 'v*').split('\n').filter(Boolean);
  const want = ref || tags[0] || 'HEAD';
  const commit = git(repo, 'rev-parse', `${want}^{commit}`);
  const version = (() => { try { return JSON.parse(git(repo, 'show', `${commit}:package.json`)).version; } catch { return '?'; } })();
  const out = join(ROOT, 'vendor', `avioweave-${name}`);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const tar = join(tmp, 'src.tar');
  execFileSync('git', ['-C', repo, 'archive', '-o', tar, commit, 'src', 'LICENSE']);
  execFileSync('tar', ['-xf', tar, '-C', out]);
  writeFileSync(join(out, 'VERSION.md'), `# Vendored @avioweave/${name}\n\n` +
    `- Source: https://github.com/avioweave/${name}\n- Version: ${version} (${want === 'HEAD' ? 'main, no tag yet' : want})\n` +
    `- Commit: ${commit}\n\nCopied unchanged by \`node scripts/sync-vendor.mjs ${name}\`. Do not edit these files here.\n`);
  rmSync(tmp, { recursive: true, force: true });
  console.log(`${name}: ${version} ${want} ${commit.slice(0, 7)}`);
}
