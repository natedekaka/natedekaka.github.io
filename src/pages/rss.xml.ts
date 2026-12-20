import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArtikel, getKegiatan } from '../lib/content';
import { withBase } from '../lib/i18n';

export async function GET(context: APIContext) {
  const [artikel, kegiatan, artikelEn, kegiatanEn] = await Promise.all([
    getArtikel('id'),
    getKegiatan('id'),
    getArtikel('en'),
    getKegiatan('en'),
  ]);
  const items = [
    ...artikel.map((post) => ({
      title: `[ID] ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.description,
      link: withBase(`/artikel/${post.id}/`),
    })),
    ...kegiatan.map((post) => ({
      title: `[ID] ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.description,
      link: withBase(`/kegiatan/${post.id}/`),
    })),
    ...artikelEn.map((post) => ({
      title: `[EN] ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.description,
      link: withBase(`/en/artikel/${post.id}/`),
    })),
    ...kegiatanEn.map((post) => ({
      title: `[EN] ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.description,
      link: withBase(`/en/kegiatan/${post.id}/`),
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'Catatan AI dan Informatika Nate',
    description: 'Catatan AI, Informatika SMA, dan kegiatan mengajar oleh Daniarsyah (Nate).',
    site: context.site ?? 'https://natedekaka.github.io',
    items,
    customData: '<language>id-id</language>',
  });
}
