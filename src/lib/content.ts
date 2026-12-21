import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Kegiatan = CollectionEntry<'kegiatan'>;
export type Artikel = CollectionEntry<'artikel'>;
export type KegiatanEn = CollectionEntry<'kegiatanEn'>;
export type ArtikelEn = CollectionEntry<'artikelEn'>;
export type AnyKegiatan = Kegiatan | KegiatanEn;
export type AnyArtikel = Artikel | ArtikelEn;

export async function getKegiatan(lang: Lang = 'id', publishedOnly = true) {
  const name = lang === 'en' ? 'kegiatanEn' : 'kegiatan';
  const items = await getCollection(name, ({ data }) => (publishedOnly ? !data.draft : true));
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getArtikel(lang: Lang = 'id', publishedOnly = true) {
  const name = lang === 'en' ? 'artikelEn' : 'artikel';
  const items = await getCollection(name, ({ data }) => (publishedOnly ? !data.draft : true));
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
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

export function kelasLabel(kelas: string, lang: Lang = 'id') {
  if (kelas === 'Umum') return lang === 'en' ? 'General' : 'Umum';
  return lang === 'en' ? `Grade ${kelas === 'X' ? '10' : kelas === 'XI' ? '11' : '12'}` : `Kelas ${kelas}`;
}

export function topikLabel(topik: string) {
  const map: Record<string, string> = {
    ai: 'AI',
    'literasi-ai': 'Literasi AI',
    'literasi-digital': 'Literasi Digital',
  };
  return map[topik] || topik.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
