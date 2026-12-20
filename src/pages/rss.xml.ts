import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArtikel, getKegiatan } from '../lib/content';

export async function GET(context: APIContext) {
  const [artikel, kegiatan] = await Promise.all([getArtikel(), getKegiatan()]);
  const items = [
    ...artikel.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/artikel/${post.id}/`,
    })),
    ...kegiatan.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/kegiatan/${post.id}/`,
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
