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
