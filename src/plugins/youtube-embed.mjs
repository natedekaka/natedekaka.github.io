// Plugin hast Sätteri (prosesor Markdown Astro): ubah tautan YouTube di Markdown
// menjadi pemutar video (iframe) siap putar. Tanpa dependensi tambahan.

const YOUTUBE_URL =
  /(?:youtube(?:-nocookie)?\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;

export default {
  name: 'youtube-embed',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = String(node.properties?.href ?? '');
      const match = href.match(YOUTUBE_URL);
      if (!match) return;

      const title = ctx.textContent(node).trim() || 'Video YouTube';

      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'iframe',
        properties: {
          src: `https://www.youtube-nocookie.com/embed/${match[1]}`,
          title,
          loading: 'lazy',
          allow:
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          allowfullscreen: true,
          referrerpolicy: 'strict-origin-when-cross-origin',
          style:
            'width:100%; max-width:720px; aspect-ratio:16/9; height:auto; border:0; border-radius:12px;',
        },
        children: [],
      });
    },
  },
};
