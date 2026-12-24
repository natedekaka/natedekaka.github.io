#!/usr/bin/env node
// Validates Content Calendar (content/plan/calendar.json) against published articles.
// Handles nested folder structure (content/artikel/YYYY/MM/).
// Checks:
// 1. Every article/kegiatan in calendar has matching file in content/artikel/ or content/kegiatan/
// 2. Dates and publishedAt are consistent between calendar and frontmatter
// 3. No ambiguous date ties without unique publishedAt
// 4. Reports missing entries and extra entries
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, basename } from 'node:path';

const root = process.cwd();
const calendarPath = join(root, 'content', 'plan', 'calendar.json');

function walk(dir, base = dir) {
  const files = [];
  try {
    for (const entry of readdirSync(dir, { withFileTypes: false })) {
      const full = join(dir, entry);
      try {
        const stat = statSync(full);
        if (stat.isDirectory()) files.push(...walk(full, base));
        else if (entry.endsWith('.md')) files.push(relative(root, full));
      } catch { /* folder may not exist yet */ }
    }
  } catch { /* folder may not exist yet */ }
  return files;
}

function parseFrontmatter(filePath) {
  const text = readFileSync(filePath, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return null;
  const yaml = fm[1];
  const isDraft = /^draft:\s*true\s*$/m.test(yaml);
  if (isDraft) return null;
  
  const field = (name) => {
    const m = yaml.match(new RegExp(`^${name}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm'));
    return m ? m[1].trim() : null;
  };
  
  const slug = relative(join(root, 'content'), filePath).replace(/\.md$/, '');
  
  return {
    date: field('date'),
    publishedAt: field('publishedAt'),
    title: field('title'),
    slug,
    filePath
  };
}

// 1. Baca calendar
let calendarData;
try {
  calendarData = JSON.parse(readFileSync(calendarPath, 'utf8'));
} catch (e) {
  console.error('[calendar] Gagal membaca content/plan/calendar.json');
  process.exitCode = 1;
}

// 2. Ambil semua artikel dan kegiatan yang terbit (bukan draft)
const allMdFiles = [
  ...walk(join(root, 'content', 'artikel')),
  ...walk(join(root, 'content', 'kegiatan'))
];

const publishedFiles = allMdFiles
  .map(f => parseFrontmatter(join(root, f)))
  .filter(Boolean);

// Buat peta slug -> file info (mencari di mana saja di dalam content/artikel/ atau content/kegiatan/)
const publishedMap = new Map();
publishedFiles.forEach(f => {
  publishedMap.set(f.slug, f);
});

// 3. Validasi calendar vs articles
const issues = [];

if (calendarData.articles) {
  calendarData.articles.forEach(entry => {
    const articleFile = publishedMap.get(entry.slug);
    
    if (!articleFile) {
      // Coba cari file dengan nama slug sama di mana saja
      const foundFile = allMdFiles.find(f => {
        const fm = f.filePath.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!fm) return false;
        const yaml = fm[1];
        return yaml.includes(entry.slug);
      });
      
      if (!foundFile) {
        issues.push(`[calendar] Artikel di calendar tadi tidak ditemukan di content/artikel/: ${entry.slug}`);
        return;
      }
      // Gunakan file yang ditemukan
      articleFile = parseFrontmatter(foundFile);
    }
    
    if (!articleFile) return;
    
    // Check: dates consistency
    if (entry.date !== articleFile.date) {
      issues.push(`[calendar] Tanggal berbeda untuk ${entry.slug}: calendar=${entry.date}, frontmatter=${articleFile.date}`);
    }
    
    // Check: publishedAt consistency
    if (entry.publishedAt !== articleFile.publishedAt) {
      issues.push(`[calendar] publishedAt berbeda untuk ${entry.slug}: calendar=${entry.publishedAt}, frontmatter=${articleFile.publishedAt}`);
    }
    
    // Check: if date same as other articles, publishedAt must be unique
    const sameDateArticles = publishedFiles.filter(f => f.date === entry.date && f.slug !== entry.slug);
    if (sameDateArticles.length > 0) {
      const publishedAtValues = sameDateArticles.map(a => a.publishedAt);
      const isCurrentUnique = !publishedAtValues.includes(entry.publishedAt);
      if (!isCurrentUnique) {
        issues.push(`[calendar] Tanggal ${entry.date} punya publishedAt duplicate tanpa publishedAt unik untuk ${entry.slug}`);
      }
    }
  });
}

if (calendarData.kegiatan) {
  calendarData.kegiatan.forEach(entry => {
    const kegiatanFile = publishedMap.get(entry.slug);
    
    if (!kegiatanFile) {
      // Coba cari file dengan nama slug sama di mana saja
      const foundFile = allMdFiles.find(f => {
        const fm = f.filePath.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!fm) return false;
        const yaml = fm[1];
        return yaml.includes(entry.slug);
      });
      
      if (!foundFile) {
        issues.push(`[calendar] Kegiatan di calendar tadi tidak ditemukan di content/kegiatan/: ${entry.slug}`);
        return;
      }
      // Gunakan file yang ditemukan
      kegiatanFile = parseFrontmatter(foundFile);
    }
    
    if (!kegiatanFile) return;
    
    if (entry.date !== kegiatanFile.date) {
      issues.push(`[calendar] Tanggal berbeda untuk kegiatan ${entry.slug}: calendar=${entry.date}, frontmatter=${kegiatanFile.date}`);
    }
    
    if (entry.publishedAt !== kegiatanFile.publishedAt) {
      issues.push(`[calendar] publishedAt berbeda untuk kegiatan ${entry.slug}: calendar=${entry.publishedAt}, frontmatter=${kegiatanFile.publishedAt}`);
    }
  });
}

// Report
if (issues.length > 0) {
  console.error('[calendar] Isu terdeteksi:');
  for (const issue of issues) console.error(`  ${issue}`);
  console.error('[calendar] Perbaiki calendar.json atau frontmatter artikel terkait.');
  process.exitCode = 1;
} else {
  console.log('[calendar] OK: Semua entri calendar konsisten dengan file Markdown.');
  process.exitCode = 0;
}