#!/usr/bin/env node
// Ensures published posts have an unambiguous newest-first order.
// When multiple posts share the same `date`, each needs a distinct `publishedAt`
// so the homepage and archives always show the truly newest post first.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();

function walk(dir, base = dir) {
  const files = [];
  try {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) files.push(...walk(full, base));
      else if (entry.endsWith('.md')) files.push(relative(root, full));
    }
  } catch { /* folder may not exist yet */ }
  return files;
}

const collections = [
  'content/artikel',
  'content/kegiatan',
  'content/en/artikel',
  'content/en/kegiatan',
];

const groups = new Map();
let checked = 0;

for (const dir of collections) {
  for (const file of walk(join(root, dir))) {
    const text = readFileSync(join(root, file), 'utf8');
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fm) continue;
    const yaml = fm[1];
    const isDraft = /^draft:\s*true\s*$/m.test(yaml);
    if (isDraft) continue;

    const field = (name) => {
      const m = yaml.match(new RegExp(`^${name}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm'));
      return m ? m[1].trim() : null;
    };
    const dateStr = field('date');
    if (!dateStr) continue;
    const publishedAtStr = field('publishedAt');
    const effective = Date.parse(publishedAtStr || dateStr);
    if (Number.isNaN(effective)) {
      console.error(`[order] Tanggal tidak valid di ${file}: date=${dateStr}, publishedAt=${publishedAtStr}`);
      process.exitCode = 1;
      continue;
    }
    checked++;
    const key = `${dir}|${effective}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ file, date: dateStr, publishedAt: publishedAtStr });
  }
}

const ties = [...groups.values()].filter((list) => list.length > 1);
if (ties.length > 0) {
  console.error(`[order] Urutan terbaru ambigu pada ${ties.length} grup tanggal/waktu yang sama:`);
  for (const list of ties) {
    console.error(`  - ${list[0].date}${list[0].publishedAt ? ' (' + list[0].publishedAt + ')' : ''}`);
    for (const item of list) console.error(`      ${item.file}`);
  }
  console.error('[order] Tambahkan publishedAt unik (ISO UTC, mis. "2026-12-24T12:00:00Z") pada artikel yang terbit di hari yang sama.');
  process.exitCode = 1;
} else {
  console.log(`[order] OK (${checked} pos terbit, urutan terbaru unik)`);
}
