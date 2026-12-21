#!/usr/bin/env node
// Reports Indonesian posts that have no English counterpart in content/en/.
// Matching is by relative path (same slug and folder structure).
// Exit code 0 by default (warning only); pass --strict to fail when translations are missing.
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

function walk(dir, base = dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full, base));
    else if (entry.endsWith('.md')) files.push(relative(base, full));
  }
  return files;
}

const strict = process.argv.includes('--strict');
const pairs = [
  { id: 'content/artikel', en: 'content/en/artikel', label: 'Artikel' },
  { id: 'content/kegiatan', en: 'content/en/kegiatan', label: 'Kegiatan' },
];

let missingTotal = 0;
for (const { id, en, label } of pairs) {
  let idFiles = [];
  let enFiles = [];
  try { idFiles = walk(id); } catch { /* folder may not exist yet */ }
  try { enFiles = walk(en); } catch { /* folder may not exist yet */ }
  const enSet = new Set(enFiles);
  const missing = idFiles.filter((file) => !enSet.has(file));
  missingTotal += missing.length;
  if (missing.length === 0) {
    console.log(`[i18n] ${label}: OK (${idFiles.length} file, semua ada versi EN)`);
  } else {
    console.log(`[i18n] ${label}: ${missing.length} belum ada versi EN:`);
    for (const file of missing) console.log(`  - ${en}/${file}`);
  }
}

if (missingTotal > 0) {
  console.log('\n[i18n] Terjemahkan ke content/en/... dengan slug/path yang sama (frontmatter lang: en).');
  if (strict) process.exitCode = 1;
}
