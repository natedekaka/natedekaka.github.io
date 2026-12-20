import { getCollection, type CollectionEntry } from 'astro:content';

export type Kegiatan = CollectionEntry<'kegiatan'>;
export type Artikel = CollectionEntry<'artikel'>;
export type Post = Kegiatan | Artikel;

export async function getKegiatan(publishedOnly = true) {
  const items = await getCollection('kegiatan', ({ data }) => (publishedOnly ? !data.draft : true));
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getArtikel(publishedOnly = true) {
  const items = await getCollection('artikel', ({ data }) => (publishedOnly ? !data.draft : true));
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function slugFromId(id: string) {
  // id is like "2026/12/slug"
  return id;
}

export function kelasLabel(kelas: string) {
  if (kelas === 'Umum') return 'Umum';
  return `Kelas ${kelas}`;
}

export function topikLabel(topik: string) {
  return topik.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
