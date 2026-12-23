---
title: "HTML & CSS Dasar untuk Membuat Website Portofolio Siswa"
date: 2026-12-23
publishedAt: "2026-12-23T09:49:14Z"
description: "Tutorial lengkap membuat website portofolio siswa dengan HTML dan CSS: struktur halaman, langkah demi langkah, template siap copy-paste, file unduhan, dan tips responsif."
kelas: "Umum"
elemen: "TIK"
topik: ["web", "html", "css", "desain-web"]
tags: ["html", "css", "web", "portofolio", "informatika-sma"]
sumber:
  - nama: "MDN - HTML"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
    catatan: "referensi resmi; akses 2026-12-23"
  - nama: "MDN - CSS"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS"
    catatan: "referensi resmi; akses 2026-12-23"
  - nama: "web.dev - Learn CSS"
    url: "https://web.dev/learn/css"
    catatan: "kursus CSS; akses 2026-12-23"
  - nama: "GitHub Docs - GitHub Pages"
    url: "https://docs.github.com/en/pages"
    catatan: "dokumentasi hosting statis; akses 2026-12-23"
  - nama: "W3C - How to Meet WCAG 2.2"
    url: "https://www.w3.org/WAI/WCAG22/quickref/"
    catatan: "panduan aksesibilitas; akses 2026-12-23"
image: "/images/artikel/html-css-dasar-portofolio-siswa/cover.svg"
draft: false
---

Portofolio siswa paling berguna ketika ia bukan sekadar tugas, tetapi tempat menyimpan bukti belajar: proyek yang pernah kamu buat, keterampilan yang sedang kamu latih, dan cara orang menghubungimu.

Kabar baiknya, kamu tidak perlu framework atau akun berbayar. Satu file HTML dan satu file CSS sudah cukup untuk membuat halaman yang rapi, responsif, dan bisa dipublikasikan gratis.

Artikel ini memandu dari nol:

- memahami peran HTML dan CSS,
- menyusun struktur halaman portofolio,
- menulis kode langkah demi langkah,
- menguji di HP dan desktop,
- dan memakai **template lengkap siap copy-paste** (juga tersedia sebagai file unduhan).

Tidak perlu pengalaman sebelumnya. Kalau kamu bisa mengetik dan menyimpan file, kamu bisa mengikuti tutorial ini.

![Ilustrasi: jendela browser menampilkan halaman portofolio dengan hero, avatar, dan tiga kartu proyek](/images/artikel/html-css-dasar-portofolio-siswa/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Menjelaskan perbedaan HTML (struktur) dan CSS (tampilan).
- Menulis halaman HTML semantik dengan heading, tautan, gambar, dan daftar.
- Memakai CSS untuk warna, tipografi, jarak, border, dan layout.
- Membuat layout dua kolom yang berubah menjadi satu kolom di HP.
- Menjelaskan fungsi `box-sizing`, Flexbox, Grid, dan media query sederhana.
- Menguji halaman di browser dan memperbaiki kesalahan umum.
- Mempublikasikan halaman statis (opsional) dengan GitHub Pages.

## Konsep inti

### 1. HTML itu struktur, CSS itu tampilan

Analoginya seperti rumah:

- **HTML** adalah kerangka dan ruangan: dinding, pintu, jendela, label ruangan.
- **CSS** adalah cat, furnitur, pencahayaan, dan tata letaknya.

HTML memberi **makna** pada isi: ini judul, ini paragraf, ini tautan, ini gambar. CSS mengatur **bagaimana** isi itu ditampilkan: ukuran, warna, jarak, posisi.

```html
<h1>Halo, saya Nadia.</h1>
<p>Ini paragraf tentang saya.</p>
<a href="mailto:nadia@contoh.com">Hubungi saya</a>
```

```css
h1 { color: #0f766e; }
p  { line-height: 1.7; }
a  { text-decoration: underline; }
```

Browser membaca HTML, lalu menerapkan CSS yang cocok.

![Perbandingan kode HTML dan CSS untuk sebuah kartu proyek dengan hasil render di bawahnya](/images/artikel/html-css-dasar-portofolio-siswa/html-css.svg)

### 2. Struktur halaman portofolio

Untuk versi pertama, kamu hanya perlu satu halaman dengan enam bagian:

1. **Header + nav**: namamu dan tautan ke bagian halaman.
2. **Hero**: siapa kamu, satu kalimat, dan tombol aksi.
3. **Tentang**: latar singkat dan keterampilan.
4. **Proyek**: 3 kartu berisi judul, deskripsi, dan tautan.
5. **Kontak**: email atau media sosial.
6. **Footer**: hak cipta dan tahun.

![Wireframe halaman portofolio: header dan nav, hero, tentang, proyek, kontak, footer, dengan keterangan fungsi tiap bagian](/images/artikel/html-css-dasar-portofolio-siswa/struktur-halaman.svg)

### 3. Istilah HTML yang perlu kamu tahu

| Istilah | Arti | Contoh |
|---|---|---|
| **Elemen** | Satu blok konten | `<p>Halo</p>` |
| **Tag** | Penanda pembuka/penutup | `<h1>` dan `</h1>` |
| **Atribut** | Info tambahan pada tag | `href`, `src`, `alt`, `class` |
| **Nesting** | Elemen di dalam elemen lain | `<div><p>…</p></div>` |
| **Semantic** | Tag yang menjelaskan makna | `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` |

Gunakan tag semantik bila ada, bukan semua `<div>`. Tag semantik membantu pembaca layar dan membuat kode lebih mudah dipahami.

```html
<header>...</header>
<main>
  <section>...</section>
</main>
<footer>...</footer>
```

### 4. Istilah CSS yang perlu kamu tahu

```css
.card { padding: 24px; color: #0f172a; }
```

- `.card` adalah **selector** (memilih elemen dengan `class="card"`).
- `padding` adalah **property**.
- `24px` adalah **value**.
- Satu pasangan property-value diakhiri titik koma.

| Selector | Memilih |
|---|---|
| `h1` | Semua elemen `<h1>` |
| `.card` | Semua elemen dengan `class="card"` |
| `#proyek` | Elemen dengan `id="proyek"` |
| `.card a` | Semua `<a>` di dalam `.card` |

Gunakan **class** untuk gaya yang berulang, **id** untuk penanda bagian atau tautan internal. Jangan memakai id untuk menggaya banyak elemen.

![Diagram box model CSS: content di tengah, lalu padding, border, dan margin, dengan contoh kode](/images/artikel/html-css-dasar-portofolio-siswa/box-model.svg)

### 5. Struktur folder

```text
portofolio-saya/
├── index.html
├── style.css
└── assets/
    └── foto-profil.svg
```

Nama `index.html` penting: browser dan hosting akan menganggapnya sebagai halaman utama.

### 6. Prinsip desain yang sederhana

- **Satu halaman, satu tujuan**: menunjukkan siapa kamu dan karya yang bisa dilihat.
- **Hierarki**: judul besar, subjudul sedang, teks biasa kecil.
- **Kontras**: teks gelap di latar terang (atau sebaliknya) harus mudah dibaca.
- **Spasi**: beri ruang antar bagian; jangan menumpuk semuanya.
- **Konsisten**: satu font, 2–3 warna utama.
- **Mobile-first**: banyak pengunjung akan membuka dari HP.

## Persiapan

Sebelum menulis kode:

- Editor: VS Code (gratis) atau editor apa pun.
- Browser: Chrome, Edge, Firefox, atau Safari terbaru.
- Folder kerja: `portofolio-saya/` dengan file `index.html`, `style.css`, dan folder `assets/`.
- Foto profil: gunakan foto atau ilustrasi yang kamu punya haknya.

Buka folder itu di editor, lalu ikuti langkah berikut.

## Tutorial langkah demi langkah

### Langkah 1: Kerangka HTML

Buat `index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nadia Putri - Portofolio Siswa</title>
  <meta name="description" content="Portofolio siswa Nadia Putri: proyek web, data, dan desain.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- isi halaman akan ditambahkan di sini -->
</body>
</html>
```

Penjelasan singkat:

- `lang="id"` memberi tahu bahasa halaman.
- `charset="UTF-8"` agar huruf dan simbol tampil benar.
- `viewport` adalah kunci tampilan di HP.
- `title` muncul di tab browser dan hasil pencarian.
- `link rel="stylesheet"` menghubungkan file CSS.

Simpan, lalu buka `index.html` di browser. Halamannya masih kosong, dan itu normal.

### Langkah 2: Header dan navigasi

Tambahkan di dalam `<body>`:

```html
<header class="site-header">
  <a class="logo" href="#beranda">Nadia<span>.</span></a>
  <nav aria-label="Navigasi utama">
    <a href="#tentang">Tentang</a>
    <a href="#proyek">Proyek</a>
    <a href="#kontak">Kontak</a>
  </nav>
</header>
```

`#tentang` adalah tautan internal ke elemen dengan `id="tentang"`. Atribut `aria-label` memberi nama navigasi untuk pembaca layar.

### Langkah 3: Hero

```html
<main>
  <section class="hero" id="beranda">
    <div>
      <p class="eyebrow">Siswa SMA · Kelas XI</p>
      <h1>Halo, saya <span>Nadia Putri</span>.</h1>
      <p class="lead">Saya suka membuat website, mengolah data, dan menjelaskan hal rumit dengan cara yang sederhana.</p>
      <div class="actions">
        <a class="button primary" href="#proyek">Lihat proyek</a>
        <a class="button secondary" href="#kontak">Hubungi saya</a>
      </div>
    </div>
    <img class="avatar" src="assets/foto-profil.svg" alt="Ilustrasi avatar sederhana berwarna teal" width="220" height="220">
  </section>
</main>
```

Perhatikan:

- `<main>` menandai isi utama.
- `<h1>` hanya satu per halaman.
- `<img>` wajib punya `alt` yang bermakna. `width` dan `height` membantu mencegah halaman "melompat" saat gambar dimuat.

### Langkah 4: Bagian tentang

Tambahkan setelah hero, masih di dalam `<main>`:

```html
<section class="section" id="tentang">
  <p class="eyebrow">Tentang</p>
  <h2>Belajar dengan membuat.</h2>
  <p>Saya siswa kelas XI yang tertarik pada pengembangan web dan AI. Saya suka mengubah ide menjadi halaman yang bisa dipakai orang lain.</p>
  <ul class="skills">
    <li>HTML &amp; CSS</li>
    <li>Python</li>
    <li>Desain visual</li>
  </ul>
</section>
```

Di HTML, tanda `&` ditulis `&amp;`.

### Langkah 5: Kartu proyek

```html
<section class="section" id="proyek">
  <p class="eyebrow">Proyek</p>
  <h2>Beberapa hal yang saya buat.</h2>
  <div class="projects">
    <article class="card">
      <h3>Pemilah Sampah AI</h3>
      <p>Model klasifikasi gambar untuk membedakan sampah organik dan anorganik.</p>
      <p class="tag">Teachable Machine · HTML</p>
      <a href="#" aria-label="Lihat proyek Pemilah Sampah AI">Lihat proyek →</a>
    </article>
    <!-- ulangi <article class="card"> untuk proyek kedua dan ketiga -->
  </div>
</section>
```

`<article>` cocok untuk unit konten yang berdiri sendiri, seperti satu kartu proyek.

### Langkah 6: Kontak dan footer

```html
<section class="contact" id="kontak">
  <h2>Mari berteman.</h2>
  <p>Terbuka untuk diskusi tentang web, AI, atau belajar bersama.</p>
  <a class="button light" href="mailto:nadia@contoh.com">nadia@contoh.com</a>
</section>

<footer class="site-footer">
  <p>© 2026 Nadia Putri. Dibuat dengan HTML &amp; CSS.</p>
</footer>
```

Tutup dengan `</body>` dan `</html>`.

### Langkah 7: CSS dasar dan variabel warna

Buat `style.css`:

```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0f766e;
  --accent-soft: #ccfbf1;
  --border: #e2e8f0;
  --radius: 16px;
  --max: 1000px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.7;
  color: var(--text);
  background: var(--bg);
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: var(--accent);
}
```

Variabel di `:root` membuat warna mudah diganti di satu tempat. Coba ganti `--accent` menjadi `#0284c7` dan lihat hasilnya.

### Langkah 8: Header dan hero dengan Flexbox/Grid

```css
.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: var(--max);
  margin: 0 auto;
  padding: 1rem 1.25rem;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2rem;
  align-items: center;
  max-width: var(--max);
  margin: 0 auto;
  padding: 3rem 1.25rem 4rem;
}

h1 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.15;
}

.avatar {
  justify-self: center;
  width: min(220px, 60vw);
  border-radius: 50%;
  background: var(--accent-soft);
}
```

- `display: flex` menata header dalam satu baris.
- `display: grid` dengan dua kolom membagi hero: teks lebih lebar, avatar lebih sempit.
- `clamp()` membuat ukuran judul menyesuaikan lebar layar.
- `margin: 0 auto` memusatkan kontainer yang punya `max-width`.

### Langkah 9: Kartu proyek dengan Grid

```css
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.card h3,
.card p {
  margin: 0;
}

.card a {
  margin-top: auto;
  font-weight: 700;
  text-decoration: none;
}
```

`repeat(auto-fit, minmax(240px, 1fr))` adalah pola responsif yang kuat: kartu minimal 240px, lalu mengisi ruang yang tersedia, dan turun baris sendiri di layar sempit.

### Langkah 10: Media query untuk HP

```css
@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 2rem;
  }

  .avatar {
    grid-row: 1;
  }

  nav {
    gap: 0.75rem;
    font-size: 0.85rem;
  }

  .contact {
    margin-top: 2rem;
    border-radius: 0;
  }
}
```

Media query berarti: *jika lebar layar maksimal 700px, terapkan aturan ini.* Hero berubah dari dua kolom menjadi satu kolom, dan avatar dipindah ke atas agar terlihat lebih dulu.

### Langkah 11: Uji di browser

1. Simpan kedua file.
2. Buka `index.html` di browser, lalu refresh.
3. Klik kanan → **Inspect** (atau tekan `F12`).
4. Aktifkan **device toolbar** (ikon HP) dan coba ukuran 390px (HP) dan 768px (tablet).
5. Cek:
   - tidak ada scroll horizontal,
   - teks tidak terpotong,
   - tombol mudah ditekan,
   - gambar tampil dan `alt`-nya masuk akal,
   - tautan nav melompat ke bagian yang benar.

### Langkah 12 (opsional): Publikasikan dengan GitHub Pages

1. Buat repository baru di GitHub, misalnya `portofolio-siswa`.
2. Unggah `index.html`, `style.css`, dan folder `assets/`.
3. Buka **Settings → Pages**.
4. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Simpan dan tunggu beberapa saat.
6. Alamatnya akan berbentuk `https://username.github.io/portofolio-siswa/`.

Dokumentasi GitHub Pages punya panduan quickstart jika kamu ingin langkah yang lebih detail.

## Template lengkap siap copy-paste

Simpan kode di bawah sebagai dua file terpisah: `index.html` dan `style.css`.

### index.html

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nadia Putri - Portofolio Siswa</title>
  <meta name="description" content="Portofolio siswa Nadia Putri: proyek web, data, dan desain.">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="site-header">
    <a class="logo" href="#beranda">Nadia<span>.</span></a>
    <nav aria-label="Navigasi utama">
      <a href="#tentang">Tentang</a>
      <a href="#proyek">Proyek</a>
      <a href="#kontak">Kontak</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="beranda">
      <div>
        <p class="eyebrow">Siswa SMA · Kelas XI</p>
        <h1>Halo, saya <span>Nadia Putri</span>.</h1>
        <p class="lead">Saya suka membuat website, mengolah data, dan menjelaskan hal rumit dengan cara yang sederhana.</p>
        <div class="actions">
          <a class="button primary" href="#proyek">Lihat proyek</a>
          <a class="button secondary" href="#kontak">Hubungi saya</a>
        </div>
      </div>
      <img class="avatar" src="assets/foto-profil.svg" alt="Ilustrasi avatar sederhana berwarna teal" width="220" height="220">
    </section>

    <section class="section" id="tentang">
      <p class="eyebrow">Tentang</p>
      <h2>Belajar dengan membuat.</h2>
      <p>Saya siswa kelas XI yang tertarik pada pengembangan web dan AI. Saya suka mengubah ide menjadi halaman yang bisa dipakai orang lain, dan saya sedang belajar menulis kode yang rapi serta mudah dibaca.</p>
      <ul class="skills">
        <li>HTML &amp; CSS</li>
        <li>Python</li>
        <li>Desain visual</li>
      </ul>
    </section>

    <section class="section" id="proyek">
      <p class="eyebrow">Proyek</p>
      <h2>Beberapa hal yang saya buat.</h2>
      <div class="projects">

        <article class="card">
          <h3>Pemilah Sampah AI</h3>
          <p>Model klasifikasi gambar untuk membedakan sampah organik dan anorganik.</p>
          <p class="tag">Teachable Machine · HTML</p>
          <a href="#" aria-label="Lihat proyek Pemilah Sampah AI">Lihat proyek →</a>
        </article>

        <article class="card">
          <h3>Jadwal Kelas Digital</h3>
          <p>Halaman jadwal pelajaran yang bisa dicari dan diakses dari HP.</p>
          <p class="tag">HTML · CSS · Responsif</p>
          <a href="#" aria-label="Lihat proyek Jadwal Kelas Digital">Lihat proyek →</a>
        </article>

        <article class="card">
          <h3>Poster Literasi Digital</h3>
          <p>Infografis tentang cara memeriksa berita sebelum membagikannya.</p>
          <p class="tag">Desain · Riset</p>
          <a href="#" aria-label="Lihat proyek Poster Literasi Digital">Lihat proyek →</a>
        </article>

      </div>
    </section>

    <section class="contact" id="kontak">
      <h2>Mari berteman.</h2>
      <p>Terbuka untuk diskusi tentang web, AI, atau belajar bersama.</p>
      <a class="button light" href="mailto:nadia@contoh.com">nadia@contoh.com</a>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 Nadia Putri. Dibuat dengan HTML &amp; CSS.</p>
  </footer>

</body>
</html>
```

### style.css

```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0f766e;
  --accent-dark: #115e59;
  --accent-soft: #ccfbf1;
  --border: #e2e8f0;
  --radius: 16px;
  --max: 1000px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.7;
  color: var(--text);
  background: var(--bg);
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: var(--accent);
}

:focus-visible {
  outline: 3px solid #0ea5a4;
  outline-offset: 3px;
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: var(--max);
  margin: 0 auto;
  padding: 1rem 1.25rem;
}

.logo {
  font-size: 1.25rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--text);
}

.logo span {
  color: var(--accent);
}

nav {
  display: flex;
  gap: 1rem;
  font-size: 0.95rem;
}

nav a {
  color: var(--muted);
  text-decoration: none;
}

nav a:hover {
  color: var(--accent);
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2rem;
  align-items: center;
  max-width: var(--max);
  margin: 0 auto;
  padding: 3rem 1.25rem 4rem;
}

.eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
}

h1 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.15;
}

h1 span {
  color: var(--accent);
}

.lead {
  max-width: 42ch;
  font-size: 1.1rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.button {
  display: inline-block;
  padding: 0.7rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
}

.primary {
  background: var(--accent);
  color: #ffffff;
}

.primary:hover {
  background: var(--accent-dark);
}

.secondary {
  border: 2px solid var(--accent);
  color: var(--accent);
}

.avatar {
  justify-self: center;
  width: min(220px, 60vw);
  border-radius: 50%;
  background: var(--accent-soft);
}

.section {
  max-width: var(--max);
  margin: 0 auto;
  padding: 2.5rem 1.25rem;
}

.section h2 {
  margin: 0 0 0.75rem;
  font-size: clamp(1.5rem, 3vw, 2rem);
}

.section p {
  max-width: 65ch;
  color: var(--muted);
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 0.85rem;
  font-weight: 600;
}

.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.card h3,
.card p {
  margin: 0;
}

.card p {
  font-size: 0.95rem;
}

.card a {
  margin-top: auto;
  font-weight: 700;
  text-decoration: none;
}

.card a:hover {
  text-decoration: underline;
}

.tag {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #64748b;
}

.contact {
  max-width: var(--max);
  margin: 3rem auto 0;
  padding: 2.5rem 1.25rem;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
}

.contact h2 {
  margin: 0 0 0.5rem;
}

.contact p {
  margin: 0 0 1.25rem;
  color: #ccfbf1;
}

.button.light {
  background: #ffffff;
  color: var(--accent);
}

.site-footer {
  max-width: var(--max);
  margin: 0 auto;
  padding: 2rem 1.25rem;
  color: var(--muted);
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 2rem;
  }

  .avatar {
    grid-row: 1;
  }

  nav {
    gap: 0.75rem;
    font-size: 0.85rem;
  }

  .contact {
    margin-top: 2rem;
    border-radius: 0;
  }
}
```

## Hasil dan file unduhan

Template ini sudah diuji di desktop dan ukuran HP.

![Tangkapan layar template portofolio versi desktop: hero, tentang, tiga kartu proyek, dan kontak](/images/artikel/html-css-dasar-portofolio-siswa/portofolio-desktop.webp)

*Tangkapan layar: hasil render template artikel ini di Chromium, 1200px. Diambil 2026-12-23.*

![Tangkapan layar template portofolio versi HP: avatar di atas, hero, tentang, dan kartu proyek](/images/artikel/html-css-dasar-portofolio-siswa/portofolio-mobile.webp)

*Tangkapan layar: hasil render template yang sama pada lebar 390px. Diambil 2026-12-23.*

[Unduh template portofolio (ZIP)](/files/portofolio-siswa/portofolio-siswa.zip)

Isi ZIP: `index.html`, `style.css`, `assets/foto-profil.svg`, dan `README.md` berisi petunjuk.

## Kustomisasi: jadikan milikmu

Ganti bagian berikut:

- [ ] Nama, kelas, dan tagline di hero.
- [ ] Paragraf "Tentang" dan daftar keterampilan.
- [ ] Tiga kartu proyek: judul, deskripsi, tag, dan tautan.
- [ ] Email dan media sosial di bagian kontak.
- [ ] Foto profil (dan `alt`-nya).
- [ ] Warna di `:root`: `--accent`, `--accent-soft`, `--bg`.
- [ ] Judul halaman di `<title>` dan `description`.
- [ ] Footer: nama dan tahun.

Tips: ubah satu hal, refresh, lihat hasilnya. Lebih mudah menemukan kesalahan daripada mengubah sepuluh hal sekaligus.

## Kesalahan umum

| Gejala | Penyebab umum | Perbaikan |
|---|---|---|
| CSS tidak berubah | Nama file salah / belum disimpan | Pastikan `href="style.css"` dan simpan file |
| Gambar tidak muncul | Path salah / file tidak ada | Cek `assets/foto-profil.svg` dan huruf besar-kecil |
| Halaman melebar di HP | Elemen lebar tetap / gambar besar | `max-width: 100%`, hindari width tetap besar |
| Hero tidak jadi dua kolom | Typo di `grid-template-columns` | Cek titik koma dan nama properti |
| Kartu tidak sejajar | Height berbeda | `display: flex; flex-direction: column` |
| Teks sulit dibaca | Kontras kurang | Gelapkan teks atau terangkan latar |
| Tautan nav tidak melompat | `id` tidak cocok | `href="#proyek"` harus cocok dengan `id="proyek"` |
| Font aneh | Font tidak tersedia | Gunakan `system-ui` atau font web yang resmi |

## Checklist aksesibilitas

- [ ] Setiap gambar punya `alt` yang menjelaskan isinya.
- [ ] Kontras teks cukup (uji dengan alat kontras).
- [ ] Tautan punya teks yang jelas, bukan hanya "klik di sini".
- [ ] Fokus keyboard terlihat (`:focus-visible`).
- [ ] Heading berurutan: `h1` → `h2` → `h3`.
- [ ] Navigasi memakai `<nav>` dan bisa diakses dari keyboard.
- [ ] Tidak ada informasi yang disampaikan hanya lewat warna.
- [ ] Teks bisa diperbesar tanpa merusak layout.

WCAG 2.2 adalah acuan yang lebih lengkap jika kamu ingin memeriksa lebih jauh.

## Ide pengembangan

Setelah versi pertama selesai:

1. **Halaman proyek terpisah**: buat `proyek-1.html` dan tautkan dari kartu.
2. **Dark mode**: tambahkan tombol yang mengganti class di `<body>` dengan sedikit JavaScript.
3. **Galeri gambar**: tambahkan beberapa foto proyek dengan `alt`.
4. **Form kontak**: gunakan layanan form statis atau tautan `mailto`.
5. **Animasi halus**: `transition` pada hover, hormati `prefers-reduced-motion`.
6. **Halaman CV**: tambahkan tautan PDF.
7. **Domain sendiri**: setelah puas dengan hasilnya.

Untuk mendalami HTML dan CSS:

[Learn HTML & CSS – Full Course for Beginners](https://www.youtube.com/watch?v=a_iQb1lnAEQ)

*Video: freeCodeCamp.org via YouTube, 5:21:44. Diakses 2026-12-23.*

Untuk melihat proses membangun portofolio dari awal sampai deploy:

[Build and deploy a portfolio website](https://www.youtube.com/watch?v=_xkSvufmjEs)

*Video: freeCodeCamp.org via YouTube, 2:23:15. Diakses 2026-12-23.*

## Latihan singkat

1. Ganti palet warna menjadi biru laut, lalu bandingkan keterbacaannya.
2. Tambahkan kartu proyek keempat.
3. Ubah hero menjadi satu kolom di semua ukuran layar. Apa yang terjadi pada avatar?
4. Tambahkan bagian "Sertifikat" dengan daftar 3 item.
5. Uji halamanmu di HP sungguhan atau mode perangkat. Catat satu masalah yang kamu temukan dan cara memperbaikinya.

## Ringkasan

- HTML memberi struktur dan makna; CSS mengatur tampilan.
- Mulai dari struktur halaman: header, hero, tentang, proyek, kontak, footer.
- Gunakan tag semantik, `alt` bermakna, dan heading berurutan.
- Variabel CSS memudahkan perubahan warna dan jarak.
- Flexbox cocok untuk baris; Grid cocok untuk kartu dan layout dua kolom.
- Media query membuat layout menyesuaikan ukuran layar.
- Uji di HP dan desktop, lalu perbaiki satu masalah pada satu waktu.
- Portofolio yang baik tumbuh dari proyek yang nyata, bukan hanya desain.

## Referensi

- MDN Web Docs. *HTML*. https://developer.mozilla.org/en-US/docs/Web/HTML (akses 2026-12-23).
- MDN Web Docs. *CSS*. https://developer.mozilla.org/en-US/docs/Web/CSS (akses 2026-12-23).
- web.dev. *Learn CSS*. https://web.dev/learn/css (akses 2026-12-23).
- GitHub Docs. *GitHub Pages*. https://docs.github.com/en/pages (akses 2026-12-23).
- W3C. *How to Meet WCAG 2.2*. https://www.w3.org/WAI/WCAG22/quickref/ (akses 2026-12-23).
