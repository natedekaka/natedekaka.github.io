import { getArtikel } from './content';
import { withBase, type Lang } from './i18n';
import { kelasLabel } from './content';

export interface SearchEntry {
  id: string;
  title: string;
  description: string;
  url: string;
  date: string;
  kelas: string;
  topik: string[];
  tags: string[];
  headings: string;
}

/**
 * Builds a compact search document per article.
 * Body text is not indexed in full; only headings are extracted to keep the
 * JSON small while still making section titles searchable.
 */
export async function getSearchEntries(lang: Lang = 'id'): Promise<SearchEntry[]> {
  const posts = await getArtikel(lang);

  return posts.map((post) => {
    const headings = (post.body ?? '')
      .split('\n')
      .filter((line) => /^#{2,3}\s+/.test(line))
      .map((line) => line.replace(/^#{2,3}\s+/, '').trim())
      .join(' · ');

    return {
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      url: withBase(lang === 'en' ? `/en/artikel/${post.id}/` : `/artikel/${post.id}/`),
      date: post.data.date.toISOString().slice(0, 10),
      kelas: kelasLabel(post.data.kelas, lang),
      topik: post.data.topik,
      tags: post.data.tags,
      headings,
    };
  });
}
