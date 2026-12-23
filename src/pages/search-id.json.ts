import type { APIRoute } from 'astro';
import { getSearchEntries } from '../lib/search';

export const GET: APIRoute = async () => {
  const entries = await getSearchEntries('id');

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
