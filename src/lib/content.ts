import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Kegiatan = CollectionEntry<'kegiatan'>;
export type Artikel = CollectionEntry<'artikel'>;
export type KegiatanEn = CollectionEntry<'kegiatanEn'>;
export type ArtikelEn = CollectionEntry<'artikelEn'>;
export type AnyKegiatan = Kegiatan | KegiatanEn;
export type AnyArtikel = Artikel | ArtikelEn;

type Dated = { id: string; data: { date: Date; publishedAt?: Date } };

/** Effective publish time: precise `publishedAt` when present, otherwise day-level `date`. */
export function publishTime(post: Dated): number {
  return (post.data.publishedAt ?? post.data.date).valueOf();
}

/** Newest-first comparator with deterministic tie-breakers. */
export function compareNewest(a: Dated, b: Dated): number {
  return publishTime(b) - publishTime(a)
    || b.data.date.valueOf() - a.data.date.valueOf()
    || b.id.localeCompare(a.id);
}

export function sortByNewest<T extends Dated>(items: T[]): T[] {
  return items.sort(compareNewest);
}

export async function getKegiatan(lang: Lang = 'id', publishedOnly = true) {
  const name = lang === 'en' ? 'kegiatanEn' : 'kegiatan';
  const items = await getCollection(name, ({ data }) => (publishedOnly ? !data.draft : true));
  return sortByNewest(items);
}

export async function getArtikel(lang: Lang = 'id', publishedOnly = true) {
  const name = lang === 'en' ? 'artikelEn' : 'artikel';
  const items = await getCollection(name, ({ data }) => (publishedOnly ? !data.draft : true));
  return sortByNewest(items);
}

// Indonesian posts that do not have an English translation yet (matched by path/id).
// Used to show them on /en/ pages with a "translation coming soon" badge, linking to the ID page.
export async function getArtikelFallback() {
  const [id, en] = await Promise.all([getArtikel('id'), getArtikel('en')]);
  const enIds = new Set(en.map((p) => p.id));
  return id.filter((p) => !enIds.has(p.id));
}

export async function getKegiatanFallback() {
  const [id, en] = await Promise.all([getKegiatan('id'), getKegiatan('en')]);
  const enIds = new Set(en.map((p) => p.id));
  return id.filter((p) => !enIds.has(p.id));
}

export function formatDate(date: Date, lang: Lang = 'id') {
  const locale = lang === 'en' ? 'en-US' : 'id-ID';
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function readingMinutes(text: string | undefined, lang: Lang = 'id') {
  const words = (text || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-\[\]()!|]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const wpm = lang === 'en' ? 220 : 200;
  return Math.max(1, Math.round(words / wpm));
}

export function readingLabel(minutes: number, lang: Lang = 'id') {
  return lang === 'en' ? `${minutes} min read` : `${minutes} menit baca`;
}

export function kelasLabel(kelas: string, lang: Lang = 'id') {
  if (kelas === 'Umum') return lang === 'en' ? 'General' : 'Umum';
  return lang === 'en' ? `Grade ${kelas === 'X' ? '10' : kelas === 'XI' ? '11' : '12'}` : `Kelas ${kelas}`;
}

export function topikLabel(topik: string) {
  const map: Record<string, string> = {
    ai: 'AI',
    iot: 'IoT',
    'literasi-ai': 'Literasi AI',
    'literasi-digital': 'Literasi Digital',
  };
  return map[topik] || topik.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function getTopTopics(lang: Lang = 'id', limit = 8) {
  const items = lang === 'en'
    ? [...await getArtikel('en'), ...await getArtikelFallback()]
    : await getArtikel('id');
  const counts = new Map<string, number>();
  for (const post of items) {
    for (const topic of post.data.topik ?? []) {
      if (!topic || topic === 'ai') continue;
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([topic, count]) => ({ topic, count }));
}

export async function getAllTopics(lang: Lang = 'id') {
  const items = lang === 'en'
    ? [...await getArtikel('en'), ...await getArtikelFallback()]
    : await getArtikel('id');
  const counts = new Map<string, number>();
  for (const post of items) {
    const keys = new Set([...(post.data.topik ?? []), ...(post.data.tags ?? [])]);
    for (const topic of keys) {
      if (!topic) continue;
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([topic, count]) => ({ topic, count }));
}
