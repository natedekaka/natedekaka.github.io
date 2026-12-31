export type Lang = 'id' | 'en';

export const defaultLang: Lang = 'id';
export const languages: Lang[] = ['id', 'en'];

// GitHub Pages project site base path (e.g. "/informatika.github.io"). Empty in dev.
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!base) return path;
  return path === '/' ? `${base}/` : `${base}${path}`;
}

export function stripBase(pathname: string): string {
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest === '' ? '/' : rest;
  }
  return pathname;
}

export const ui = {
  id: {
    siteName: 'Catatan AI dan Informatika Nate',
    tagline: 'Catatan AI, Informatika SMA, dan kegiatan mengajar.',
    byline: 'Catatan AI, Informatika SMA, dan kegiatan mengajar oleh Daniarsyah (Nate).',
    nav: {
      home: 'Beranda',
      articles: 'Artikel',
      allArticles: 'Semua Artikel',
      contents: 'Daftar Isi',
      classes: 'Kelas',
      classX: 'Kelas X',
      classXI: 'Kelas XI',
      classXII: 'Kelas XII',
      classUmum: 'Umum',
      ai: 'AI',
      topics: 'Topik',
      activities: 'Kegiatan',
      about: 'Tentang',
      start: 'Mulai di Sini',
    },
    home: {
      eyebrow: 'Guru Informatika SMA',
      intro: 'Materi Informatika SMA dan catatan AI yang ringkas, praktis, dan siap dipakai kembali di kelas — ditulis oleh Daniarsyah (Nate).',
      ctaArticles: 'Baca Artikel',
      ctaActivities: 'Lihat Kegiatan',
      shortcuts: 'Pintasan',
      latestArticles: 'Artikel Terbaru',
      latestArticlesDesc: 'Materi Informatika SMA dan catatan AI (SMA + Umum).',
      latestActivities: 'Kegiatan Terbaru',
      latestActivitiesDesc: 'Dokumentasi kegiatan mengajar, refleksi, dan catatan personal.',
      exploreTopics: 'Jelajahi Topik',
      exploreTopicsDesc: 'Topik materi yang sering dibahas di catatan ini.',
      allTopics: 'Lihat semua topik',
      all: 'Lihat semua',
      noArticles: 'Belum ada artikel yang dipublish. Tambahkan file Markdown di',
      noActivities: 'Belum ada kegiatan yang dipublish. Tambahkan file Markdown di',
      panelFocusLabel: 'Fokus',
      panelFocus: 'Informatika SMA Kelas X–XII + AI (SMA & Umum).',
      panelContentLabel: 'Isi',
      panelContent: 'Materi, tutorial langkah demi langkah, dan catatan kegiatan/refleksi yang bisa dipraktikkan.',
      panelForLabel: 'Untuk siapa',
      panelFor: 'Siswa SMA, rekan guru, dan pembaca umum.',
      articleCount: 'artikel',
      featuredTopics: 'Topik unggulan',
    },
    articles: {
      eyebrow: 'Artikel',
      title: 'Artikel Pembelajaran',
      desc: 'Materi Informatika SMA (Kelas X, XI, XII) dan catatan AI untuk pembelajaran maupun umum.',
      empty: 'Belum ada artikel yang dipublish.',
    },
    contents: {
      eyebrow: 'Daftar Isi',
      title: 'Daftar Isi Artikel',
      desc: 'Daftar lengkap artikel, dikelompokkan per kelas dan elemen. Halaman ini diperbarui otomatis setiap ada posting baru.',
      empty: 'Belum ada artikel yang dipublish.',
      count: 'artikel',
    },
    activities: {
      eyebrow: 'Kegiatan',
      title: 'Kegiatan & Catatan',
      desc: 'Dokumentasi kegiatan mengajar/sekolah, refleksi, dan catatan personal.',
      empty: 'Belum ada kegiatan yang dipublish.',
    },
    about: {
      eyebrow: 'Tentang',
      title: 'Daniarsyah (Nate)',
      meta: 'Guru Informatika SMA · Penulis Catatan AI dan Informatika Nate',
      p1: 'Saya <strong>Daniarsyah</strong>, biasa dipanggil <strong>Nate</strong>. Saya guru Informatika yang senang merapikan materi, praktik, dan pengalaman mengajar menjadi catatan yang bisa dipakai kembali.',
      p2: 'Situs <strong>Catatan AI dan Informatika Nate</strong> berisi:',
      list: [
        'Artikel pembelajaran <strong>Informatika SMA kelas X, XI, dan XII</strong>.',
        'Catatan <strong>AI</strong> untuk pembelajaran SMA maupun catatan umum yang relevan.',
        'Dokumentasi kegiatan mengajar/sekolah, refleksi, dan catatan personal.',
      ],
      sourceTitle: 'Catatan sumber',
      sourceBody: 'Untuk materi kurikulum SMA, saya mengutamakan sumber resmi Kemendikdasmen/Kemendikbudristek. Untuk topik AI/teknologi yang cepat berubah, saya berusaha mencantumkan sumber primer/kredibel serta tanggal akses atau versi yang relevan.',
      personalTitle: 'Personal singkat',
      personalBody: 'Di luar kelas, saya seorang suami dan ayah dari tiga anak. Peran ini juga yang membuat saya peduli pada pembelajaran yang sederhana, masuk akal, dan berguna.',
      linksTitle: 'Kontak & tautan',
    },
    classPage: { eyebrow: 'Kelas', descPrefix: 'Materi dan catatan Informatika SMA untuk', empty: 'Belum ada artikel untuk' },
    topic: { eyebrow: 'Topik', descPrefix: 'Artikel dengan topik', empty: 'Belum ada artikel untuk topik ini.' },
    topicsIndex: { eyebrow: 'Topik', title: 'Semua Topik', desc: 'Jelajahi semua topik dan tag artikel.', count: 'topik' },
    post: { article: 'Artikel', activity: 'Kegiatan', topic: 'Topik', references: 'Referensi', toc: 'Daftar isi', tags: 'Tag', newer: 'Lebih baru', older: 'Lebih lama', related: 'Artikel terkait', navLabel: 'Navigasi artikel', tutorial: 'Tutorial', allArticles: 'Semua', tutorialOnly: 'Tutorial' },
    tools: {
      copy: 'Salin',
      copied: 'Tersalin!',
      copyCode: 'Salin kode',
      presentOn: 'Mode presentasi',
      presentOff: 'Keluar mode presentasi',
      presentLabel: 'Perbesar tampilan untuk proyektor',
    },
    search: {
      nav: 'Cari',
      eyebrow: 'Pencarian',
      title: 'Cari Artikel',
      desc: 'Cari di judul, deskripsi, topik, dan judul bagian artikel.',
      label: 'Kata kunci',
      placeholder: 'Misalnya: deepfake, html, prompt…',
      hint: 'Pencarian berjalan di browser. Tidak ada kata kunci yang dikirim ke server.',
      loading: 'Memuat indeks…',
      minChars: 'Ketik minimal 2 karakter.',
      results: 'hasil',
      noResults: 'Tidak ada hasil. Coba kata lain atau pilih topik di bawah.',
      error: 'Indeks gagal dimuat. Coba muat ulang halaman.',
      topics: 'Coba topik:',
    },
    notFound: { eyebrow: '404', title: 'Halaman tidak ditemukan', desc: 'Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.', back: 'Kembali ke beranda' },
    footer: {
      desc: 'Catatan AI, Informatika SMA, dan kegiatan mengajar oleh Daniarsyah (Nate).',
      explore: 'Halaman',
      classesTopics: 'Kelas & Topik',
      links: 'Tautan',
      navLabel: 'Navigasi footer',
      cta: 'Cari Artikel',
      backToTop: 'Kembali ke atas',
      lastUpdated: 'Terakhir diperbarui',
    },
    drawer: { settings: 'Pengaturan', language: 'Bahasa', theme: 'Tema' },
    langLabel: 'Bahasa',
    switchTo: { id: 'ID', en: 'EN' },
    fallbackBadge: 'Versi Inggris belum tersedia',
  },
  en: {
    siteName: 'Catatan AI dan Informatika Nate',
    tagline: 'Notes on AI, high school Informatics, and teaching activities.',
    byline: 'Notes on AI, high school Informatics, and teaching activities by Daniarsyah (Nate).',
    nav: {
      home: 'Home',
      articles: 'Articles',
      allArticles: 'All Articles',
      contents: 'Contents',
      classes: 'Grades',
      classX: 'Grade 10',
      classXI: 'Grade 11',
      classXII: 'Grade 12',
      classUmum: 'General',
      ai: 'AI',
      topics: 'Topics',
      activities: 'Activities',
      about: 'About',
      start: 'Start Here',
    },
    home: {
      eyebrow: 'Informatics Teacher',
      intro: 'Practical Informatics and AI notes for high school—clear, classroom-ready, and easy to reuse. Written by Daniarsyah (Nate).',
      ctaArticles: 'Read Articles',
      ctaActivities: 'See Activities',
      shortcuts: 'Shortcuts',
      latestArticles: 'Latest Articles',
      latestArticlesDesc: 'High school Informatics materials and AI notes (SMA + General).',
      latestActivities: 'Latest Activities',
      latestActivitiesDesc: 'Teaching activities, reflections, and personal notes.',
      exploreTopics: 'Explore Topics',
      exploreTopicsDesc: 'Topics frequently covered in these notes.',
      allTopics: 'View all topics',
      all: 'View all',
      noArticles: 'No published articles yet. Add a Markdown file in',
      noActivities: 'No published activities yet. Add a Markdown file in',
      panelFocusLabel: 'Focus',
      panelFocus: 'High school Informatics (Grades 10–12) + AI (school & general).',
      panelContentLabel: 'What’s here',
      panelContent: 'Learning materials, step-by-step tutorials, and teaching/reflection notes you can put into practice.',
      panelForLabel: 'For',
      panelFor: 'High school students, fellow teachers, and general readers.',
      articleCount: 'articles',
      featuredTopics: 'Featured topics',
    },
    articles: {
      eyebrow: 'Articles',
      title: 'Learning Articles',
      desc: 'High school Informatics materials (Grade 10, 11, 12) and AI notes for learning and general interest.',
      empty: 'No published articles yet.',
    },
    contents: {
      eyebrow: 'Contents',
      title: 'Article Contents',
      desc: 'A complete list of articles, grouped by grade and element. This page updates automatically when new posts are published.',
      empty: 'No published articles yet.',
      count: 'articles',
    },
    activities: {
      eyebrow: 'Activities',
      title: 'Activities & Notes',
      desc: 'Teaching/school activity logs, reflections, and personal notes.',
      empty: 'No published activities yet.',
    },
    about: {
      eyebrow: 'About',
      title: 'Daniarsyah (Nate)',
      meta: 'Informatics Teacher · Author of Catatan AI dan Informatika Nate',
      p1: 'I am <strong>Daniarsyah</strong>, usually called <strong>Nate</strong>. I am an Informatics teacher who enjoys turning lessons, practice, and teaching experiences into notes that can be reused.',
      p2: '<strong>Catatan AI dan Informatika Nate</strong> contains:',
      list: [
        'Learning articles for <strong>Indonesian high school Informatics (Grades 10, 11, and 12)</strong>.',
        '<strong>AI</strong> notes for high school learning and relevant general topics.',
        'Teaching/school activity logs, reflections, and personal notes.',
      ],
      sourceTitle: 'Source note',
      sourceBody: 'For curriculum-related materials, I prioritize official sources from Indonesia’s Ministry of Education (Kemendikdasmen/Kemendikbudristek). For fast-changing AI/technology topics, I try to include primary/credible sources and the relevant access date or version.',
      personalTitle: 'A short personal note',
      personalBody: 'Outside the classroom, I am a husband and a father of three. That role also shapes why I care about learning that is simple, sensible, and useful.',
      linksTitle: 'Links',
    },
    classPage: { eyebrow: 'Grade', descPrefix: 'Informatics materials and notes for', empty: 'No articles yet for' },
    topic: { eyebrow: 'Topic', descPrefix: 'Articles about', empty: 'No articles for this topic yet.' },
    topicsIndex: { eyebrow: 'Topics', title: 'All Topics', desc: 'Browse all article topics and tags.', count: 'topics' },
    post: { article: 'Article', activity: 'Activity', topic: 'Topic', references: 'References', toc: 'Contents', tags: 'Tags', newer: 'Newer', older: 'Older', related: 'Related articles', navLabel: 'Article navigation', tutorial: 'Tutorial', allArticles: 'All', tutorialOnly: 'Tutorials' },
    tools: {
      copy: 'Copy',
      copied: 'Copied!',
      copyCode: 'Copy code',
      presentOn: 'Presentation mode',
      presentOff: 'Exit presentation mode',
      presentLabel: 'Enlarge display for projector',
    },
    search: {
      nav: 'Search',
      eyebrow: 'Search',
      title: 'Search Articles',
      desc: 'Search titles, descriptions, topics, and article section headings.',
      label: 'Keyword',
      placeholder: 'Try: deepfake, html, prompt…',
      hint: 'Search runs in your browser. No keyword is sent to a server.',
      loading: 'Loading index…',
      minChars: 'Type at least 2 characters.',
      results: 'results',
      noResults: 'No results. Try another word or pick a topic below.',
      error: 'The index failed to load. Try reloading the page.',
      topics: 'Try a topic:',
    },
    notFound: { eyebrow: '404', title: 'Page not found', desc: 'Sorry, the page you are looking for does not exist or has been moved.', back: 'Back to home' },
    footer: {
      desc: 'Notes on AI, high school Informatics, and teaching activities by Daniarsyah (Nate).',
      explore: 'Pages',
      classesTopics: 'Classes & Topics',
      links: 'Links',
      navLabel: 'Footer navigation',
      cta: 'Search Articles',
      backToTop: 'Back to top',
      lastUpdated: 'Last updated',
    },
    drawer: { settings: 'Settings', language: 'Language', theme: 'Theme' },
    langLabel: 'Language',
    switchTo: { id: 'ID', en: 'EN' },
    fallbackBadge: 'English version coming soon',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

export function localePath(path: string, lang: Lang) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'id') return withBase(clean);
  return withBase(clean === '/' ? '/en/' : `/en${clean}`);
}

export function switchLangPath(pathname: string, target: Lang) {
  const clean = stripBase(pathname).replace(/\/+$/, '') || '/';
  const isEn = clean === '/en' || clean.startsWith('/en/');
  const idPath = isEn ? clean.replace(/^\/en/, '') || '/' : clean;
  return localePath(idPath, target);
}

export function langFromPath(pathname: string): Lang {
  const clean = stripBase(pathname);
  return clean === '/en' || clean.startsWith('/en/') ? 'en' : 'id';
}
